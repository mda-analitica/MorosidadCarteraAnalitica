// Video 3, versión historia: dónde está la mora. Una sola cifra a la vez. 1310 cuadros (43,7 s).
import React from 'react';
import {AbsoluteFill,Audio,Easing,interpolate,random,staticFile,useCurrentFrame} from 'remotion';
import {C,cl,SAL,REB,r,pulso,Titulo,Pie} from './Recorrido';
import {Frase} from './Consejo';
import {Velo} from './Intros';
import {App,Cierre} from './Linea';
export const DURH=1310;
const lin=(f:number,a:number[],b:number[])=>interpolate(f,a,b,cl);
const Moneda:React.FC<{x:number;y:number;d:number;o?:number;g?:number;luz?:number}>=({x,y,d,o=1,g=1,luz=0})=><div style={{position:'absolute',left:x-d/2,top:y-d/2,width:d,height:d,borderRadius:'50%',transform:`scale(${Math.max(.1,Math.abs(g))},1)`,opacity:o,background:'radial-gradient(circle at 34% 28%,#ffe9ae 0,#f0bf55 42%,#b9812a 100%)',boxShadow:`inset 0 0 0 ${d*.068}px #d99f3c,0 8px 18px rgba(0,0,0,.45)${luz>0?`,0 0 ${26*luz}px rgba(240,191,85,.6)`:''}`,color:'#7c5312',font:`700 ${d*.51}px/${d}px Inter Display`,textAlign:'center'}}>$</div>;
const rej=(i:number)=>[540+(i%10-4.5)*82,430+(9-Math.floor(i/10))*82];

// Escena 1: caen y luego se apagan
const Caen:React.FC<{f:number}>=({f})=><div style={{position:'absolute',inset:0,transformOrigin:'540px 800px',transform:`scale(${1+.05*lin(f,[0,250],[0,1])})`}}>{Array.from({length:100},(_,i)=>{const[x,y]=rej(i),a=-34+i*.8+random('h'+i)*10,q=interpolate(f,[a,a+16],[0,1],{...cl,easing:Easing.bounce}),t=random('t'+i)*22;return <Moneda key={i} x={x} y={y-(1-q)*1150} d={74} o={1-.8*r(f,152+t,172+t)}/>})}</div>;

// Escena 2: se separan por tipo de crédito (63, 14, 11, 10 y 2 de cada 100)
const GR:[string,number,number,number][]=[['Consumo sin libranza',63,50,7],['Comercial',14,482,2],['Micro- crédito',11,628,2],['Consumo con libranza',10,774,2],['Vivienda',2,920,2]];
const DEST=GR.flatMap(([,n,x,c],k)=>Array.from({length:n},(_,i)=>[x+28+(i%c)*57,1090-Math.floor(i/c)*57,k]));
const Montones:React.FC<{f:number}>=({f})=>{const L=r(f,596,614),n=r(f,600,618,REB);return <>
 {DEST.map(([x,y,k],i)=>{const[a,b]=rej(i),t=536+i*.32,q=r(f,t,t+30);return <Moneda key={i} x={a+(x-a)*q} y={b+(y-b)*q-Math.sin(Math.PI*q)*70} d={74-22*q} o={k?1-.68*L:1} luz={k?0:L}/>})}
 {GR.map(([t,,x,c],k)=><div key={t} style={{position:'absolute',top:1136,left:x-(k?18:10),width:c*57+(k?34:20),textAlign:'center',font:`${k?600:700} ${k?25:38}px/1.15 Inter Display`,letterSpacing:'-.01em',color:k?'#a9bdb7':'#ffe3a0',opacity:r(f,580+k*3,596+k*3)*(k?1-.35*L:1)}}>{t.replace('- ','')}</div>)}
 <div style={{position:'absolute',left:50,width:399,top:462,textAlign:'center',font:'700 128px/1 Inter Display',letterSpacing:'-.045em',color:'#ffd57a',transform:`scale(${n})`,opacity:Math.min(1,n*2)}}>$63</div></>};

// Escena 3: entre más tiempo, menos monedas encendidas
const Apagan:React.FC<{f:number}>=({f})=><div style={{position:'absolute',inset:0,transformOrigin:'540px 800px',transform:`scale(${1+.04*lin(f,[936,1090],[0,1])})`}}>{Array.from({length:63},(_,i)=>{const t=966+random('z'+i)*92,k=r(f,t,t+16);return <Moneda key={i} x={540+(i%9-4)*92} y={510+Math.floor(i/9)*92} d={82} o={1-.86*k} g={k>0&&k<1?Math.cos(Math.PI*2*k):1} luz={.6*(1-k)}/>})}</div>;

export const Historia:React.FC=()=>{const f=useCurrentFrame(),s1=r(f,232,246),s2=r(f,672,686),s3=r(f,1074,1088),a1=r(f,520,534);
 const noche=Math.max(1-r(f,234,248),pulso(f,518,532,674,688),pulso(f,922,936,1174,1188));
 return <AbsoluteFill style={{background:'radial-gradient(120% 80% at 50% 65%,#fff 0,#f4f6f5 55%,#dfe6e3 100%)',overflow:'hidden'}}>
  <AbsoluteFill style={{background:'radial-gradient(90% 65% at 50% 60%,#1d4238 0,#0b1a17 58%,#050c0a 100%)',opacity:noche}}/>
  {f<248&&<AbsoluteFill style={{opacity:1-s1}}><Caen f={f}/></AbsoluteFill>}
  {f>=240&&f<536&&<AbsoluteFill style={{opacity:1-a1,filter:a1>0?`blur(${14*a1}px)`:undefined}}><App f={f-54}/></AbsoluteFill>}
  {f>=524&&f<688&&<AbsoluteFill style={{opacity:r(f,524,538)*(1-s2)}}><Montones f={f}/></AbsoluteFill>}
  {f>=936&&f<1090&&<AbsoluteFill style={{opacity:r(f,928,944)*(1-s3)}}><Apagan f={f}/></AbsoluteFill>}
  {f>=676&&f<940&&<AbsoluteFill style={{opacity:r(f,676,690)}}><App f={f<726?702+(f-676)*24/50:f}/></AbsoluteFill>}
  <Velo o={.97*(1-r(f,232,244))}/><Velo c="#f5f7f6" o={Math.max(pulso(f,244,254,520,532),pulso(f,678,690,937,941))}/>
  <Titulo f={f} a={-60} b={150} t={['Las cooperativas tienen','$1,2 billones en mora.']} c="#fff"/>
  <Titulo f={f} a={154} b={240} t={['¿En qué créditos','está ese dinero?']} c="#fff"/>
  <Titulo f={f} a={246} b={346} t={['Vamos a ver','los datos.']} c={C.tinta}/>
  <Titulo f={f} a={350} b={526} t={['La mayor parte está en','consumo sin libranza.']} c={C.tinta}/>
  <Titulo f={f} a={532} b={680} t={['De cada $100 en mora,','$63 son de ahí.']} c="#fff"/>
  <Titulo f={f} a={684} b={790} t={['¿Y son atrasos','recientes?']} c={C.tinta}/>
  <Titulo f={f} a={794} b={926} t={['No. La mayoría lleva','más de seis meses.']} c={C.tinta}/>
  <Titulo f={f} a={936} b={1082} t={['Entre más tiempo pasa,','más difícil es cobrar.']} c="#fff"/>
  <Pie f={f} a={390} b={520} t="Todo el país, septiembre de 2026"/>
  <Frase f={f} a={1082} b={1176} t={['¿Y en tu cooperativa,','dónde está','la mora?']} y={675} s={106} c="#fff" paso={3} res="mora?"/>
  <Cierre f={f} a={1172}/>
  <Audio src={staticFile('rec/sonido_historia.wav')}/>
 </AbsoluteFill>};
