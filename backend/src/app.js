import express from 'express';
import auth from './routes/auth.js';
import ai from './routes/ai.js';
import platform from './routes/platform.js';
const app=express();
const origins=(process.env.CORS_ORIGINS||'https://codeverse-x-md.vercel.app,https://codeverse-x-smoky.vercel.app,http://localhost:3000').split(',').map(s=>s.trim());
app.disable('x-powered-by');
app.use((req,res,next)=>{
 const origin=req.headers.origin;
 if(origin&&origins.includes(origin)){res.setHeader('Access-Control-Allow-Origin',origin);res.setHeader('Access-Control-Allow-Credentials','true');res.setHeader('Vary','Origin');}
 res.setHeader('Access-Control-Allow-Headers','Content-Type, Authorization');
 res.setHeader('Access-Control-Allow-Methods','GET,POST,PATCH,DELETE,OPTIONS');
 res.setHeader('X-Content-Type-Options','nosniff');
 if(req.method==='OPTIONS')return res.status(204).end();
 // CSRF guard: cross-site mutations only from allowed origins
 if(!['GET','HEAD'].includes(req.method)&&origin&&!origins.includes(origin))return res.status(403).json({error:'Origin not allowed.'});
 next();
});
app.use(express.json({limit:'256kb'}));
app.get('/',(req,res)=>res.json({ok:true,brand:'CODEVERSE X',service:'codeverse-x-express-api',health:'/api/health'}));
app.use('/api/auth',auth);
app.use('/api/ai',ai);
app.use('/api',platform);
app.use((req,res)=>res.status(404).json({error:'Not found.'}));
app.use((err,req,res,next)=>{console.error(err?.name||'error');res.status(500).json({error:'Something went wrong. Please try again.'});});
export default app;
