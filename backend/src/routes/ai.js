import { Router } from 'express';
import { rateLimit, config, readSession, db } from '../core.js';
import { basicTutor, MODES } from '../data/tutor.js';
const r=Router();
const SYSTEM=`You are the CODEVERSE X AI Coding Mentor — a world-class programming teacher.
Teach clearly with real code examples. Match the student's language (English, Urdu or Roman Urdu).
Be warm and encouraging, never fabricate APIs or results. Keep answers focused and complete.
Use markdown with fenced code blocks.`;
r.get('/',(req,res)=>res.json({mode:config.openrouter?'ai':'basic',modes:MODES.map(m=>m.id)}));
r.post('/',async(req,res)=>{
 if(!rateLimit(req,'ai',30))return res.status(429).json({error:'Rate limit reached. Please wait a moment.'});
 const body=req.body||{}; const message=String(body.message||'').trim().slice(0,6000);
 const mode=MODES.some(m=>m.id===body.mode)?body.mode:'teach';
 if(!message)return res.status(400).json({error:'Please type a question first.'});
 const history=Array.isArray(body.history)?body.history.slice(-8):[];
 if(!config.openrouter)return res.json({reply:basicTutor(message,mode),mode:'basic',model:'CODEVERSE Basic Tutor'});
 const models=[process.env.OPENROUTER_MODEL,'openrouter/free'].filter(Boolean); let lastErr=null;
 for(const model of models){ try{
  const resp=await fetch('https://openrouter.ai/api/v1/chat/completions',{method:'POST',
   headers:{Authorization:`Bearer ${process.env.OPENROUTER_API_KEY}`,'Content-Type':'application/json','HTTP-Referer':process.env.FRONTEND_URL||'https://codeverse-x-md.vercel.app','X-Title':'CODEVERSE X'},
   body:JSON.stringify({model,messages:[{role:'system',content:`${SYSTEM}\nCurrent mentor mode: ${mode}.`},...history.filter(h=>h&&h.content).map(h=>({role:h.role==='user'?'user':'assistant',content:String(h.content).slice(0,4000)})),{role:'user',content:message}],max_tokens:1400,temperature:0.65}),
   signal:AbortSignal.timeout(55000)});
  if(!resp.ok){lastErr=`provider ${resp.status}`;continue;}
  const data=await resp.json(); const reply=data?.choices?.[0]?.message?.content;
  if(!reply){lastErr='empty reply';continue;}
  const session=readSession(req); const m=await db().catch(()=>null);
  if(m&&session)m.Conversation.create({userEmail:session.email,mode,messages:[{role:'user',content:message},{role:'assistant',content:reply}]}).catch(()=>{});
  return res.json({reply,mode:'ai',model:data.model||model,usage:data.usage||null});
 }catch(e){lastErr=e.name||'network';} }
 return res.json({reply:basicTutor(message,mode),mode:'basic-fallback',note:`Full AI is temporarily unavailable (${lastErr}). Answered by the Basic Tutor instead.`});
});
export default r;
