// Video 3: la mora por línea de crédito. 100 BPM, 1242 cuadros (41,4 s).
import React from 'react';
import {AbsoluteFill,Audio,Easing,Img,staticFile,useCurrentFrame} from 'remotion';
import {U,W,H,ST,C,SAL,REB,r,pulso,cam,Mundo,caja,Telefono,Haz,Titulo,Pie,K} from './Recorrido';
import {Frase,Rec,Toque} from './Consejo';
import {Monedas,Velo} from './Intros';
import {Hoja} from './Sector';
export const DURL=1242;
// Cierre común de la serie: frase del CONPES y logo. a = cuadro donde empieza (dura 138).
export const Cierre:React.FC<{f:number;a:number}>=({f,a})=>{const l=r(f,a+84,a+100,SAL);return <>
 <Frase f={f} a={a} b={a+88} t={['Información','comparable para','decidir mejor.']} y={590} s={112} c={C.tinta} paso={3}/>
 <div style={{position:'absolute',left:0,width:1080,top:812,textAlign:'center',font:'600 44px Inter Display',letterSpacing:'-.01em',color:C.verde,opacity:pulso(f,a+14,a+28,a+76,a+88),transform:`translateY(${24*(1-r(f,a+14,a+30,SAL))}px)`}}>En línea con el CONPES 4051 de 2021.</div>
 {f>=a+82&&<AbsoluteFill style={{alignItems:'center',justifyContent:'center'}}><Img src={staticFile('rec/logo.png')} style={{width:600,opacity:l,transform:`scale(${1.3-.3*l+.03*r(f,a+100,a+138,Easing.linear)})`,filter:`blur(${12*(1-l)}px)`}}/></AbsoluteFill>}</>};

const Y0=880,TAP=742;
const Tira:React.FC<{p:string}>=({p})=><div style={{position:'absolute',top:Y0*U}}><Hoja p={p}/></div>;
const Todo:React.FC<{p:string}>=({p})=><><Hoja p="m"/><Tira p={p}/></>;
// Barras de participación: [y, ancho]
const BP=[[141,194.5],[172.75,42.75],[204,33],[235.5,29.5],[266.6,7]],XB=154.5;
const CAM:K[]=[[186,213,330,1.45,12,24,-3,860],[238,213,380,2.2,5,8,-1,860],[290,213,402,2.42,2,-3,0,860],[376,213,402,2.5,0,2,0,860],[480,213,402,2.52,0,-2,0,860],[530,213,402,2.44,2,3,0,860],[702,213,402,2.52,0,-2,0,860],[734,213,402,2.44,0,0,0,860],[800,213,402,2.48,2,3,0,860],[930,213,402,2.56,0,-2,0,860]];
const Fila:React.FC<{f:number;a:number;b:number;y:number;h:number;x:number;w:number;p:string;sc:number}>=({f,a,b,y,h,x,w,p,sc})=>{const q=r(f,a,a+16,REB)*(1-r(f,b-12,b));return q<=.01?null:<div style={{position:'absolute',left:x*U,top:(y+Y0+ST-sc)*U,transform:`translateZ(${18*q*U}px)`,opacity:Math.min(1,q*3)}}>
 <Rec x={x} y={y+Y0} w={w} h={h} rad={12} style={{boxShadow:`0 ${12*q*U}px ${30*q*U}px rgba(0,0,0,.5)`}}><Todo p={p}/></Rec><Haz w={w} h={h} rad={12} t={r(f,a+4,a+44,Easing.linear)} op={pulso(f,a+2,a+8,a+34,a+44)}/></div>};
export const App:React.FC<{f:number}>=({f})=>{const sc=703*r(f,226,296)+363*r(f,484,524)+244*r(f,TAP+14,TAP+56),dos=r(f,TAP+3,TAP+11);
 const osc=pulso(f,384,398,466,480)+pulso(f,544,558,686,700)+pulso(f,846,860,918,930);
 return <Mundo k={cam(f,CAM)} style={{opacity:r(f,186,200),transform:`translateY(${700*(1-r(f,186,222,SAL))}px) translateX(${-1500*r(f,922,938,Easing.in(Easing.cubic))}px)`}}>
 <Telefono><div style={{position:'absolute',left:0,top:(ST-sc)*U}}><Todo p="l0"/>
   {f<390&&BP.map(([y,w],i)=>{const g=r(f,300+i*7,330+i*7,SAL),e=r(f,318+i*7,330+i*7);return <React.Fragment key={i}><div style={{...caja(XB+w*g,Y0+y-1,w*(1-g)+.5,26.5),background:'#fff'}}/><div style={{...caja(XB+w+.5,Y0+y-1,411-XB-w,26.5),background:'#fff',opacity:1-e}}/></React.Fragment>})}
   {dos>0&&<div style={{opacity:dos}}><Tira p="l1"/>{[[773,23],[796.5,23.5],[820.5,23],[844,23.5],[868.5,22]].map(([y,h],i)=><div key={i} style={{...caja(24,Y0+y,382,h),background:'#fff',opacity:1-r(f,TAP+46+i*9,TAP+58+i*9)}}/>)}</div>}</div>
  <div style={{...caja(0,0,W,H),background:C.noche,opacity:.5*osc}}/></Telefono>
 <Fila f={f} a={386} b={480} x={24} y={132} w={384} h={42} p="l0" sc={sc}/>
 <Fila f={f} a={550} b={700} x={24} y={601} w={384} h={42} p="l0" sc={sc}/>
 <Fila f={f} a={604} b={700} x={24} y={453} w={384} h={42} p="l0" sc={sc}/>
 <Fila f={f} a={850} b={930} x={22} y={843} w={386} h={25.5} p="l1" sc={sc}/>
 <Toque f={f} a={TAP} x={238} y={467+Y0+ST-1066}/></Mundo>};

export const Linea:React.FC=()=>{const f=useCurrentFrame(),ini=r(f,176,190),noche=pulso(f,922,936,1106,1120),sal=r(f,1012,1026);
 return <AbsoluteFill style={{background:'radial-gradient(120% 80% at 50% 65%,#fff 0,#f4f6f5 55%,#dfe6e3 100%)',overflow:'hidden'}}>
  <AbsoluteFill style={{background:'radial-gradient(90% 65% at 50% 60%,#1d4238 0,#0b1a17 58%,#050c0a 100%)',opacity:noche}}/>
  {f>=926&&f<1028&&<AbsoluteFill style={{opacity:r(f,926,940)*(1-sal),filter:sal>0?`blur(${14*sal}px)`:undefined}}><Monedas f={f-926+62} solo/></AbsoluteFill>}
  {f>=184&&f<940&&<App f={f}/>}
  {f<192&&<AbsoluteFill style={{opacity:1-ini,transform:`scale(${1+.12*ini})`,filter:ini>0?`blur(${14*ini}px)`:undefined}}><Monedas f={f}/></AbsoluteFill>}
  <Velo c="#f5f7f6" o={pulso(f,190,202,937,941)}/>
  <Titulo f={f} a={194} b={298} t={['¿Cuánto pesa','esa línea?']} c={C.tinta}/>
  <Titulo f={f} a={302} b={482} t={['Una sola línea:','63 % de la mora.']} c={C.tinta}/>
  <Titulo f={f} a={542} b={600} t={['Con libranza:','1,58 % en mora.']} c={C.tinta}/>
  <Titulo f={f} a={602} b={702} t={['Sin libranza:','9,35 % en mora.']} c={C.tinta}/>
  <Titulo f={f} a={485} b={542} t={['Mira las dos','de consumo.']} c={C.tinta}/>
  <Titulo f={f} a={704} b={808} t={['Toca la línea y mira','qué tan vieja es.']} c={C.tinta}/>
  <Titulo f={f} a={810} b={926} t={['Más de seis meses:','$487 mil millones.']} c={C.tinta}/>
  <Titulo f={f} a={934} b={1022} t={['$487 de cada $758.','Casi dos de cada tres.']} c="#fff"/>
  <Pie f={f} a={330} b={476} t="Todo el país, septiembre de 2026"/>
  <Frase f={f} a={1024} b={1108} t={['¿Cuánto de tu mora','lleva más de','seis meses?']} y={675} s={112} c="#fff" paso={3}/>
  <Cierre f={f} a={1104}/>
  <Audio src={staticFile('rec/sonido_linea.wav')}/>
 </AbsoluteFill>};
