import express from 'express';
import cors from 'cors';
import { chromium, type Browser, type Page } from '@playwright/test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app=express();
app.use(cors()); app.use(express.json({limit:'25mb'}));
let browser:Browser|undefined;
const getBrowser=async()=>browser?.isConnected()?browser:(browser=await chromium.launch({headless:true}));
app.get('/api/health',(_req,res)=>res.json({ok:true,service:'SnapDiff capture API'}));
app.post('/api/capture',async(req,res)=>{
 const {url,viewport='desktop'}=req.body as {url?:string;viewport?:string};
 if(!url) return res.status(400).json({error:'Informe uma URL.'});
 let parsed:URL; try{parsed=new URL(url)}catch{return res.status(400).json({error:'URL inválida.'})}
 if(!['http:','https:'].includes(parsed.protocol)) return res.status(400).json({error:'Use uma URL HTTP ou HTTPS.'});
 const dimensions=viewport==='mobile'?{width:390,height:844}:{width:1440,height:900};
 let page:Page|undefined;
 try{
   const instance=await getBrowser(); page=await instance.newPage({viewport:dimensions,deviceScaleFactor:1});
   const capturePage=page;
   await capturePage.goto(parsed.toString(),{waitUntil:'networkidle',timeout:45000}).catch(async()=>{await capturePage.goto(parsed.toString(),{waitUntil:'domcontentloaded',timeout:30000})});
   await capturePage.waitForTimeout(700);
   const image=await capturePage.screenshot({fullPage:true,type:'png',animations:'disabled'});
   res.json({image:`data:image/png;base64,${image.toString('base64')}`,title:await capturePage.title(),url:parsed.toString(),viewport:dimensions, capturedAt:new Date().toISOString()});
 }catch(error){res.status(500).json({error:error instanceof Error?error.message:'Falha ao capturar a página.'})}
 finally{await page?.close()}
});
const __dirname=path.dirname(fileURLToPath(import.meta.url));
const dist=path.resolve(__dirname,'../dist');
app.use(express.static(dist));
app.get('/{*splat}',(req,res,next)=>req.path.startsWith('/api/')?next():res.sendFile(path.join(dist,'index.html')));
const port=Number(process.env.PORT)||8787;
app.listen(port,()=>console.log(`SnapDiff API pronta em http://localhost:${port}`));
process.on('SIGINT',async()=>{await browser?.close();process.exit(0)});
