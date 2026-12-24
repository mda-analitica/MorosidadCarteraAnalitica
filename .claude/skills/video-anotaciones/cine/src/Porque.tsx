// Video 7: por qué existe. Cierra la serie. 1404 cuadros (46,8 s).
import React from 'react';
import {AbsoluteFill,Audio,Easing,Img,interpolate,random,staticFile,useCurrentFrame} from 'remotion';
import {W,C,cl,SAL,REB,r,pulso,cam,Mundo,caja,Telefono,Titulo,Pie,K} from './Recorrido';
import {Frase} from './Consejo';
import {Ranking} from './ConsejoV2';
import {Clima,Domino,Iceberg,Noche,Velo} from './Intros';
import {Cierre} from './Linea';
export const DURP=1404;
const lin=(f:number,a:number[],b:number[])=>interpolate(f,a,b,cl),e=W/450;

// Ciudad: seis edificios que suman 169 ventanas, una por cooperativa
const ED=[[3,9],[3,13],[2,8],[3,11],[2,12],[3,10]],VEN:{x:number;y:number}[]=[],EDI:number[][]=[];
{let x=20;ED.forEach(([c,n])=>{const w=c*50+30,h=n*62+40;EDI.push([x,1290-h,w,h]);for(let j=0;j<n;j++)for(let i=0;i<c;i++)VEN.push({x:x+25+i*50,y:1290-h+30+j*62});x+=w+12})}
const YO=27+3*4+1; // la ventana propia, en el segundo edificio
const Urbe:React.FC<{f:number;luz:(i:number)=>number;z?:number}>=({f,luz,z=0})=>{const m=VEN.map((_,i)=>luz(i)),br=m.reduce((a,b)=>a+b,0)/169;return <AbsoluteFill style={{overflow:'hidden',background:'linear-gradient(#060d13,#0c1c22 55%,#17353a)'}}>
 <AbsoluteFill style={{background:'radial-gradient(70% 45% at 50% 82%,rgba(255,200,110,.42),rgba(255,200,110,0))',opacity:br}}/>
 {Array.from({length:46},(_,i)=><div key={i} style={{position:'absolute',left:random('ex'+i)*1080,top:random('ey'+i)*620,width:4,height:4,borderRadius:2,background:'#fff',opacity:.18+.22*Math.sin(f/14+i)}}/>)}
 <div style={{position:'absolute',inset:0,transformOrigin:`${VEN[YO].x+15}px ${VEN[YO].y+19}px`,transform:`scale(${1+z})`}}>
 {EDI.map(([x,y,w,h],i)=><div key={i} style={{position:'absolute',left:x,top:y,width:w,height:h+200,borderRadius:'12px 12px 0 0',background:'linear-gradient(90deg,#14262c,#0d1a1f)',boxShadow:'inset 2px 2px 0 rgba(255,255,255,.07)'}}/>)}
 {VEN.map((v,i)=>{const q=m[i],t=.92+.08*Math.sin(f/9+i*1.7);return <div key={i} style={{position:'absolute',left:v.x,top:v.y,width:30,height:38,borderRadius:5,background:'#1d333a'}}><div style={{position:'absolute',inset:0,borderRadius:5,background:i==YO?'linear-gradient(#a5f0da,#3fc4a3)':'linear-gradient(#ffe7a6,#f2b84f)',opacity:q*t,boxShadow:`0 0 ${22*q}px ${i==YO?'rgba(95,220,185,.8)':'rgba(255,196,94,.55)'}`}}/></div>})}
 <div style={{position:'absolute',left:-100,top:1290,width:1300,height:300,background:'#081114',borderTop:'3px solid #203c42'}}/></div></AbsoluteFill>};

// Hojas sueltas que se ordenan y forman la app
const Hoja1:React.FC<{i:number}>=({i})=><div style={{position:'absolute',inset:0,background:'#fbfdfc',borderRadius:12,padding:'16px 18px',boxSizing:'border-box',overflow:'hidden'}}>
 <div style={{width:'62%',height:12,borderRadius:6,background:'#1C4F40'}}/>{i%3==0?<div style={{display:'flex',alignItems:'flex-end',gap:9,height:78,marginTop:16}}>{[0,1,2,3,4].map(k=><div key={k} style={{flex:1,height:`${28+random('b'+i+k)*70}%`,background:k==2?'#2A9D86':'#b9cbc5',borderRadius:3}}/>)}</div>:i%3==1?<div style={{marginTop:18}}>{[0,1,2,3].map(k=><div key={k} style={{height:9,borderRadius:5,marginBottom:12,width:`${50+random('l'+i+k)*48}%`,background:'#d3dedb'}}/>)}</div>:<svg width="100%" height="82" viewBox="0 0 160 82" style={{marginTop:12}}><polyline points={[0,1,2,3,4,5].map(k=>`${4+k*30},${12+random('p'+i+k)*56}`).join(' ')} fill="none" stroke="#2A9D86" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round"/></svg>}</div>;
const G0=468,HX=540-W*1.9/2,HY=860-230*1.9+24*1.9,CW=W*1.9/4,CH=162;
const Hojas:React.FC<{f:number}>=({f})=><>{Array.from({length:24},(_,i)=>{const c=i%4,l=Math.floor(i/4),q=interpolate(f,[G0+(5-l)*2+c*2,G0+34+(5-l)*2+c*2],[0,1],{...cl,easing:Easing.inOut(Easing.cubic)}),en=r(f,206+i*2,232+i*2,SAL);
 const t=f+i*40,x0=random('hx'+i)*1040-60+Math.sin(t/34)*46,y0=330+random('hy'+i)*900+Math.cos(t/41)*40,rot=(random('hr'+i)-.5)*80+Math.sin(t/38)*14,x=x0+(HX+c*CW-x0)*q,y=y0+(HY+l*CH-y0)*q;
 return <div key={i} style={{position:'absolute',left:x,top:y,width:CW-2+2*q,height:CH-2+2*q,opacity:en*(1-r(f,G0+48,G0+62)),transform:`perspective(1400px) rotateX(${(random('ha'+i)-.5)*60*(1-q)+Math.sin(t/30)*10*(1-q)}deg) rotate(${rot*(1-q)}deg) scale(${(.6+.4*en)*(1-.12*(1-q))})`,filter:`brightness(${.62+.38*q})`,boxShadow:'0 18px 40px rgba(0,0,0,.45)',borderRadius:12}}><Hoja1 i={i}/></div>})}</>;
const KM:K[]=[[500,213,230,1.9,0,0,0,860],[530,213,230,1.9,0,0,0,860],[606,213,236,2,4,-8,1,860]];
const App:React.FC<{f:number}>=({f})=><Mundo k={cam(f,KM)} style={{opacity:r(f,G0+40,G0+56)}}><Telefono><Img src={staticFile('rec/inicio.png')} style={caja(0,24,W,e*1000)}/></Telefono></Mundo>;

const Corte:React.FC<{f:number;a:number;b:number;children:React.ReactNode}>=({f,a,b,children})=>{const q=r(f,a,a+14,SAL),s=r(f,b-12,b);return f<a||f>=b?null:<AbsoluteFill style={{opacity:Math.min(1,q*1.6),transform:`scale(${1.08-.08*q+.05*s})`,filter:q<1?`blur(${10*(1-q)}px)`:undefined,overflow:'hidden'}}>{children}</AbsoluteFill>};
export const Porque:React.FC=()=>{const f=useCurrentFrame(),n0=r(f,60,76),n2=r(f,196,212),n3=r(f,596,612);
 const V=[708,786,864,942,1020];
 return <AbsoluteFill style={{background:'radial-gradient(120% 80% at 50% 65%,#fff 0,#f4f6f5 55%,#dfe6e3 100%)',overflow:'hidden'}}>
  {f<1270&&<Noche/>}
  {f>=60&&f<214&&<AbsoluteFill style={{opacity:n0*(1-n2)}}><Urbe f={f} luz={i=>i==YO?1:0} z={.35*(1-r(f,60,200,Easing.inOut(Easing.quad)))}/></AbsoluteFill>}
  {f>=200&&f<534&&<Hojas f={f}/>}
  {f>=506&&f<614&&<App f={f}/>}
  {f>=200&&f<614&&<Velo c="#0a1815" o={.97*pulso(f,200,214,598,612)}/>}
  {f>=596&&f<722&&<AbsoluteFill style={{opacity:n3}}><Urbe f={f} luz={i=>i==YO?1:r(f,618+((i*47)%169)*.32,626+((i*47)%169)*.32)} z={.04*r(f,596,720,Easing.linear)}/></AbsoluteFill>}
  <Corte f={f} a={V[0]} b={V[1]+14}><Noche/><Ranking f={lin(f,[V[0],V[1]+14],[478,546])}/><Velo/></Corte>
  <Corte f={f} a={V[1]} b={V[2]+14}><Iceberg f={f} fijo={lin(f,[V[1],V[2]+14],[.36,.43])}/></Corte>
  <Corte f={f} a={V[2]} b={V[3]+14}><Domino f={lin(f,[V[2],V[3]+14],[26,118])} mudo/></Corte>
  <Corte f={f} a={V[3]} b={V[4]+16}><Clima f={lin(f,[V[3],V[4]+16],[72,166])} mudo/></Corte>
  {f>=1022&&f<1160&&<AbsoluteFill style={{opacity:r(f,1022,1036)*(1-r(f,1142,1158))}}><Urbe f={f} luz={()=>1} z={.10*r(f,1022,1158,Easing.linear)}/></AbsoluteFill>}
  <Frase f={f} a={-40} b={74} t={['¿Por qué es','importante poder','comparar?']} y={675} s={112} c="#fff" paso={4} res="comparar?"/>
  <Titulo f={f} a={78} b={134} t={['Imagina manejar','tu cooperativa…']} c="#fff"/>
  <Titulo f={f} a={136} b={204} t={['sin saber cómo van','las demás.']} c="#fff"/>
  <Titulo f={f} a={212} b={296} t={['En 2021, una política','pública del país','lo advirtió:']} c="#fff" s={78} y={58}/>
  <Titulo f={f} a={300} b={458} t={['la información del sector','“se encuentra dispersa','y no es comparable”.']} c="#fff" s={78} y={58}/>
  <Pie f={f} a={316} b={458} t="Documento CONPES 4051 de 2021, pág. 33"/>
  <Titulo f={f} a={462} b={602} t={['Por eso hicimos','esta herramienta.']} c="#fff"/>
  <Titulo f={f} a={610} b={714} t={['169 cooperativas,','en un solo lugar.']} c="#fff"/>
  <Titulo f={f} a={V[0]+6} b={V[1]+4} t={['Para saber en qué','puesto estás.']} c="#fff"/>
  <Titulo f={f} a={V[1]+6} b={V[2]+4} t={['Dónde está','tu mora.']} c={C.tinta}/>
  <Titulo f={f} a={V[2]+6} b={V[3]+4} t={['Si estás','preparado.']} c="#fff"/>
  <Titulo f={f} a={V[3]+6} b={V[4]+4} t={['Y cómo va','tu ciudad.']} c="#fff"/>
  <Pie f={f} a={V[1]+10} b={V[2]+2} t="CODEMA, septiembre de 2026"/><Pie f={f} a={V[3]+10} b={V[4]+2} t="Mora por línea, septiembre de 2026"/>
  <Titulo f={f} a={1030} b={1146} t={['Porque quien compara,','decide mejor.']} c="#fff"/>
  <Frase f={f} a={1150} b={1270} t={['¿Quieres verla','con tu cooperativa?','Escríbenos.']} y={675} s={104} c="#fff" paso={5} res="Escríbenos"/>
  <Cierre f={f} a={1266}/>
  <Audio src={staticFile('rec/sonido_porque.wav')}/>
 </AbsoluteFill>};
