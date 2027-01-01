import { Router } from 'express';
import { rateLimit, config, readSession, users, db } from '../core.js';
import { courses, worlds, missions, games, courseBySlug, lessonsOf, totalLessons } from '../data/data.js';
const r=Router();
const mem={progress:new Map(),xp:new Map(),arena:new Map(),adminCourses:new Map()};
const requireUser=(req,res)=>{const s=readSession(req);if(!s){res.status(401).json({error:'Please sign in first.'});return null;}return s;};
const requireAdmin=(req,res)=>{const s=readSession(req);if(!s||s.role!=='admin'){res.status(403).json({error:'Admin access required.'});return null;}return s;};

r.get('/health',(req,res)=>res.json({ok:true,service:'CODEVERSE X',backend:'express',database:config.mongo?'mongodb':'demo-layer',ai:config.openrouter?'openrouter':'basic-mode',email:config.brevo?'brevo':'demo-mode',courses:courses.length,lessons:totalLessons,time:new Date().toISOString()}));
r.post('/contact',async(req,res)=>{
 if(!rateLimit(req,'contact',10))return res.status(429).json({error:'Too many messages. Please wait a minute.'});
 const b=req.body||{};const name=String(b.name||'').trim(),email=String(b.email||'').trim(),message=String(b.message||'').trim();
 if(name.length<2)return res.status(400).json({error:'Please enter your name.'});
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return res.status(400).json({error:'Please enter a valid email.'});
 if(message.length<10)return res.status(400).json({error:'Message must be at least 10 characters.'});
 const m=await db().catch(()=>null);
 if(m)await m.Report.create({userEmail:email,subject:String(b.subject||'Contact'),message,status:'open'});
 res.json({ok:true,stored:m?'database':'demo-layer'});
});
r.get('/courses',(req,res)=>res.json({courses:courses.map(c=>({slug:c.slug,title:c.title,world:c.world,category:c.category,level:c.level,lessons:lessonsOf(c).length})),worlds,totalLessons}));
r.get('/courses/:slug',(req,res)=>{const c=courseBySlug(req.params.slug)||mem.adminCourses.get(req.params.slug);if(!c)return res.status(404).json({error:'Course not found.'});res.json({course:c});});
r.get('/missions',(req,res)=>res.json({missions}));
r.get('/arena',(req,res)=>res.json({games}));
r.post('/arena/result',async(req,res)=>{const s=requireUser(req,res);if(!s)return;
 const{game,score,won}=req.body||{};if(!games.some(g=>g.slug===game))return res.status(400).json({error:'Unknown game.'});
 const rec={userEmail:s.email,game,score:Number(score)||0,won:!!won,at:new Date().toISOString()};
 const m=await db().catch(()=>null); if(m)await m.Submission.create({userEmail:s.email,missionSlug:'arena:'+game,passed:rec.won,xp:rec.won?20:5});
 else mem.arena.set(s.email+':'+game,rec);
 res.json({ok:true,result:rec,stored:m?'database':'demo-layer'});});
r.get('/progress',async(req,res)=>{const s=requireUser(req,res);if(!s)return;
 const m=await db().catch(()=>null);
 if(m){const rows=await m.Progress.find({userEmail:s.email}).lean();return res.json({progress:rows,xp:rows.reduce((n,x)=>n+(x.xp||0),0)});}
 res.json({progress:mem.progress.get(s.email)||[],xp:mem.xp.get(s.email)||0,stored:'demo-layer'});});
r.post('/progress',async(req,res)=>{const s=requireUser(req,res);if(!s)return;
 const{courseSlug,lessonSlug,xp=0,key}=req.body||{};
 if(!courseBySlug(courseSlug))return res.status(400).json({error:'Unknown course.'});
 const m=await db().catch(()=>null);
 if(m){await m.Progress.updateOne({userEmail:s.email,courseSlug,lessonSlug},{$set:{xp:Number(xp)||0}},{upsert:true});
  if(key)await m.XpTransaction.updateOne({key},{$setOnInsert:{userEmail:s.email,amount:Number(xp)||0,reason:'lesson'}},{upsert:true});}
 else{const arr=mem.progress.get(s.email)||[];if(!arr.some(x=>x.courseSlug===courseSlug&&x.lessonSlug===lessonSlug)){arr.push({courseSlug,lessonSlug,xp:Number(xp)||0});mem.xp.set(s.email,(mem.xp.get(s.email)||0)+(Number(xp)||0));}mem.progress.set(s.email,arr);}
 res.json({ok:true,xp:mem.xp.get(s.email)||Number(xp)||0,stored:m?'database':'demo-layer'});});
r.get('/leaderboard',async(req,res)=>{const m=await db().catch(()=>null);
 if(m){const rows=await m.User.find({}).sort({xp:-1}).limit(20).select('name username xp').lean();return res.json({leaders:rows});}
 res.json({leaders:[...mem.xp.entries()].map(([email,xp])=>({name:users.get(email)?.name||email,xp})).sort((a,b)=>b.xp-a.xp).slice(0,20),stored:'demo-layer'});});
r.get('/admin',(req,res)=>{if(!requireAdmin(req,res))return;
 const list=[...users.values()].map(u=>({id:u.id,name:u.name,email:u.email,username:u.username,role:u.role,verified:u.verified,demo:!!u.demo,createdAt:u.createdAt}));
 res.json({users:list,config,stats:{users:list.length,courses:courses.length,lessons:totalLessons,missions:missions.length,games:games.length}});});
r.post('/admin/courses',(req,res)=>{if(!requireAdmin(req,res))return;
 const{slug,title,category,level}=req.body||{};
 if(!slug||!title)return res.status(400).json({error:'Slug and title are required.'});
 if(courseBySlug(slug)||mem.adminCourses.has(slug))return res.status(409).json({error:'A course with this slug already exists.'});
 const c={slug,title,category:category||'General',level:level||'Beginner',chapters:[]};mem.adminCourses.set(slug,c);
 res.status(201).json({ok:true,course:c,stored:'demo-layer'});});
r.delete('/admin/courses/:slug',(req,res)=>{if(!requireAdmin(req,res))return;
 if(!mem.adminCourses.delete(req.params.slug))return res.status(404).json({error:'Only admin-created demo courses can be deleted here.'});
 res.json({ok:true});});
export default r;
