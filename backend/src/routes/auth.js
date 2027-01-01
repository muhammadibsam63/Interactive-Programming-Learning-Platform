import { Router } from 'express';
import { users, hashPassword, verifyPassword, signSession, sessionCookie, clearCookie, readSession, publicUser, rateLimit, makeCode, checkCode, sendEmail, config, db } from '../core.js';
const r = Router();
const emailOk = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e || '');
async function findUser(email){ const m=await db().catch(()=>null); if(m){const u=await m.User.findOne({email}).lean(); if(u) return {...u,id:String(u._id)};} return users.get(email)||null; }
async function saveUser(u){ const m=await db().catch(()=>null); if(m) await m.User.updateOne({email:u.email},{$set:u},{upsert:true}); users.set(u.email,u); }
r.get('/',(req,res)=>{const s=readSession(req);res.json({user:s?{id:s.sub,email:s.email,role:s.role,name:s.name}:null,config});});
r.post('/',async(req,res)=>{
 if(!rateLimit(req,'auth',40))return res.status(429).json({error:'Too many attempts. Please wait a minute.'});
 const body=req.body||{}; const email=String(body.email||'').trim().toLowerCase();
 if(body.action==='logout'){res.setHeader('Set-Cookie',clearCookie);return res.json({ok:true});}
 if(body.action==='signup'){
  const{name,username,password}=body;
  if(!name?.trim()||name.trim().length<2)return res.status(400).json({error:'Please enter your full name.'});
  if(!emailOk(email))return res.status(400).json({error:'Please enter a valid email address.'});
  if(!password||password.length<6)return res.status(400).json({error:'Password must be at least 6 characters.'});
  if(await findUser(email))return res.status(409).json({error:'An account with this email already exists. Try signing in.'});
  const user={id:'u-'+Date.now().toString(36),name:name.trim(),email,username:(username||email.split('@')[0]).trim().toLowerCase(),role:'student',verified:false,...hashPassword(password),createdAt:new Date().toISOString()};
  await saveUser(user); const code=makeCode(email,'verify');
  const mail=await sendEmail(email,'Verify your CODEVERSE X account',`<p>Welcome to CODEVERSE X, ${user.name}.</p><p>Your verification code is <b>${code}</b>. It expires in 15 minutes.</p>`);
  res.setHeader('Set-Cookie',sessionCookie(signSession(user)));
  return res.status(201).json({user:publicUser(user),emailSent:mail.sent,demoCode:mail.sent?undefined:code,note:mail.sent?'Verification code sent to your email.':'Email service not configured yet — demo mode shows your code on screen.'});
 }
 if(body.action==='login'){
  if(!emailOk(email))return res.status(400).json({error:'Please enter a valid email address.'});
  const user=await findUser(email);
  if(!user||!verifyPassword(String(body.password||''),user.salt,user.hash))return res.status(401).json({error:'Invalid email or password.'});
  res.setHeader('Set-Cookie',sessionCookie(signSession(user)));
  return res.json({user:publicUser(user),verified:!!user.verified});
 }
 if(body.action==='verify'){
  if(!checkCode(email,'verify',body.code))return res.status(400).json({error:'That code is incorrect or expired. Request a new one.'});
  const user=await findUser(email); if(user){user.verified=true;await saveUser(user);} return res.json({ok:true});
 }
 if(body.action==='resend'){
  const user=await findUser(email); if(!user)return res.status(404).json({error:'No account found for this email.'});
  const code=makeCode(email,'verify'); const mail=await sendEmail(email,'Your CODEVERSE X verification code',`<p>Your code is <b>${code}</b>.</p>`);
  return res.json({ok:true,emailSent:mail.sent,demoCode:mail.sent?undefined:code});
 }
 if(body.action==='forgot'){
  const user=await findUser(email);
  if(!user)return res.json({ok:true,emailSent:false,note:'If an account exists for this email, a reset code has been issued.'});
  const code=makeCode(email,'reset'); const mail=await sendEmail(email,'Reset your CODEVERSE X password',`<p>Your password reset code is <b>${code}</b>. It expires in 15 minutes.</p>`);
  return res.json({ok:true,emailSent:mail.sent,demoCode:mail.sent?undefined:code,note:mail.sent?'Reset code sent to your email.':'Email service not configured yet — demo mode shows your code on screen.'});
 }
 if(body.action==='reset'){
  if(!body.password||body.password.length<6)return res.status(400).json({error:'Password must be at least 6 characters.'});
  if(!checkCode(email,'reset',body.code))return res.status(400).json({error:'That code is incorrect or expired.'});
  const user=await findUser(email); if(!user)return res.status(404).json({error:'Account not found.'});
  Object.assign(user,hashPassword(body.password)); await saveUser(user); return res.json({ok:true});
 }
 return res.status(400).json({error:'Unknown action.'});
});
export default r;
