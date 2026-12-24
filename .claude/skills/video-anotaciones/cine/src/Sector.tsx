// Video 2: el riesgo en todo el sector. 100 BPM, 1224 cuadros (40,8 s, 17 compases).
import React from 'react';
import {AbsoluteFill,Audio,Easing,Img,interpolate,staticFile,useCurrentFrame} from 'remotion';
import {U,W,H,ST,C,cl,SAL,REB,r,pulso,cam,Mundo,caja,Telefono,Haz,Titulo,Pie,K} from './Recorrido';
import {Frase,Menu,Rec,Toque} from './Consejo';
import {Globo,Puntitos} from './ConsejoV2';
import {Grupo,Cabeza,Velo} from './Intros';
export const DURS=1224;
const lin=(f:number,a:number[],b:number[])=>interpolate(f,a,b,cl);
export const Hoja:React.FC<{p:string}>=({p})=><>{[0,1].map(j=><Img key={j} src={staticFile(`rec/x${p}${j}.png`)} style={{...caja(0,j*600,W,600),height:600*U+1}}/>)}</>;

// 3. Las cuatro cifras
const TAR=[[13.4,227],[219.5,227],[13.4,346],[219.5,346]];
const CI:K[]=[[296,213,330,1.5,12,24,-3,860],[344,213,372,2.2,5,8,-1,860],[384,213,376,2.42,2,-3,0,860],[476,213,382,2.5,0,2,0,860],[496,213,430,2.5,0,0,0,860]];
const Cifras:React.FC<{f:number}>=({f})=>{const s=r(f,352,372),v=ST;return <Mundo k={cam(f,CI)} style={{opacity:r(f,296,310),filter:f<312?`blur(${14*(1-r(f,296,312))}px)`:undefined}}>
 <Telefono><div style={{position:'absolute',top:v*U}}><Hoja p="m"/></div><div style={{...caja(0,0,W,H),background:C.noche,opacity:.42*s*(1-r(f,464,480))}}/></Telefono>
 {TAR.map(([x,y],i)=>{const a=360+i*22,q=r(f,a,a+14,REB)*(1-r(f,464,480));return q<=.01?null:<div key={i} style={{position:'absolute',left:x*U,top:(y+v)*U,transform:`translateZ(${20*q*U}px)`,opacity:Math.min(1,q*3)}}><Rec x={x} y={y} w={193.6} h={107} rad={18} style={{boxShadow:`0 ${14*q*U}px ${32*q*U}px rgba(7,17,15,.42)`}}><Hoja p="m"/></Rec><Haz w={193.6} h={107} rad={18} t={r(f,a,a+34,Easing.linear)} op={pulso(f,a,a+5,a+24,a+34)}/></div>})}</Mundo>};

// 4 y 5. Evolución: riesgo y luego mora
const PX=[111,146,180,215,250,281,316,349.5,384.5,418,453,488.3],E=560/450;
const aP=(ys:number[])=>ys.map((y,i)=>[PX[i]/E-11.5,y/E-10]);
const RI=aP([842,847,924,885,907,905,937.5,974,948,990,997,1031.3]),MO=aP([844,867,960,924,942,905,944.5,970,964,987,967,1040]);
const TR=536,TM=726;
const Linea:React.FC<{f:number;pts:number[][];p:string;a:number;b:number;c:string;v:[string,string]}>=({f,pts,p,a,b,c,v})=>{const q=lin(f,[a,b],[0,11]),i=Math.min(10,Math.floor(q)),d=q-i,x=pts[i][0]+(pts[i+1][0]-pts[i][0])*d,y=pts[i][1]+(pts[i+1][1]-pts[i][1])*d,vivo=pulso(f,a-6,a,b+16,b+30);
 const placa=(t:string,px:number,py:number,o:number,der?:boolean)=><div style={{position:'absolute',left:px*U,top:py*U,transform:`translate(${der?'-100%':'0'},-50%) scale(${o})`,transformOrigin:der?'100% 50%':'0 50%',background:c,color:'#fff',font:`700 ${15*U}px/${24*U}px Inter Display`,letterSpacing:'-.01em',padding:`0 ${9*U}px`,borderRadius:12*U,whiteSpace:'nowrap'}}>{t}</div>;
 return <><div style={{...caja(62,650,x+(q>=11?7:0)-62,186),overflow:'hidden'}}><div style={{position:'absolute',left:-62*U,top:-650*U}}><Hoja p={p}/></div></div>
  <div style={{position:'absolute',left:(x-11)*U,top:(y-11)*U,width:22*U,height:22*U,borderRadius:'50%',background:c,opacity:.22*vivo}}/><div style={{position:'absolute',left:(x-5)*U,top:(y-5)*U,width:10*U,height:10*U,borderRadius:'50%',background:c,opacity:vivo}}/>
  {placa(v[0],pts[0][0]+12,pts[0][1]-17,r(f,a-6,a+8,REB))}{placa(v[1],358,816,r(f,b,b+14,REB),true)}</>};
const SCR=330;
const CE:K[]=[[480,213,382,2.5,0,0,0,860],[522,213,384,2.44,3,6,-1,850],[TR+10,213,390,2.5,2,3,0,850],[TR+130,213,404,2.56,0,-4,0,850],[TM,213,396,2.5,0,0,0,850],[TM+20,213,396,2.5,2,-3,0,850],[TM+100,213,404,2.56,0,3,0,850],[866,213,404,2.56,0,0,0,850]];
const Evol:React.FC<{f:number}>=({f})=>{const sc=SCR*r(f,484,520),er=r(f,TR+3,TR+10),em=r(f,TM+3,TM+10);return <Mundo k={cam(f,CE)} style={{transform:`translateX(${-1500*r(f,848,864,Easing.in(Easing.cubic))}px)`}}>
 <Telefono><div style={{position:'absolute',left:0,top:(ST-sc)*U}}><Hoja p="m"/>
  {er>0&&em<1&&<div style={{opacity:er}}><Hoja p="r0"/><Linea f={f} pts={RI} p="r" a={TR+20} b={TR+118} c={C.verde} v={['8,33 %','7,49 %']}/></div>}
  {em>0&&<div style={{opacity:em}}><Hoja p="m0"/><Linea f={f} pts={MO} p="m" a={TM+16} b={TM+84} c="#1F7F6C" v={['6,25 %','5,63 %']}/></div>}</div></Telefono>
 <Toque f={f} a={TR} x={77} y={553+ST-SCR}/><Toque f={f} a={TM} x={168} y={553+ST-SCR}/></Mundo>};

// 6. Vuelve el chat grupal
const Persona:React.FC<{f:number;n:string;c:string;y:number;a:number;children?:React.ReactNode;t?:string[]}>=({f,n,c,y,a,t})=><><div style={{...caja(14,y+20,38,38),borderRadius:'50%',background:c,color:'#fff',font:`700 ${17*U}px/${38*U}px Inter Display`,textAlign:'center',transform:`scale(${r(f,a,a+12,REB)})`}}>{n[0]}</div>
 <div style={{position:'absolute',left:64*U,top:(y-2)*U,font:`700 ${14*U}px Inter Display`,color:c,opacity:r(f,a,a+8)}}>{n}</div>{t&&<div style={{position:'absolute',left:44*U,top:0,width:380*U}}><Globo f={f} m={{t,y:y+17,a}}/></div>}</>;
const KV:K[]=[[850,213,206,2.5,4,8,-1,850],[900,213,214,2.4,2,2,0,850],[1026,213,214,2.46,0,-3,0,850]];
const Vuelta:React.FC<{f:number}>=({f})=><Mundo k={cam(f,KV)} style={{transform:`translate(${1300*(1-r(f,852,874,SAL))}px,${1500*r(f,1010,1026,Easing.in(Easing.cubic))}px)`}}><Telefono><div style={{...caja(0,0,W,H),background:'#e9efec'}}/>
 <div style={{position:'absolute',left:0,top:-96*r(f,912,928)*U,width:W*U,height:H*U}}><Persona f={f} n="Rosa" c="#5B6FB5" y={116} a={700} t={['Aquí bajó bastante.']}/>
 <Globo f={f} m={{t:['¿Y en todo el sector?'],y:200,yo:true,a:700}}/><Puntitos f={f} a={874} b={892} y={264} yo/>
 <Globo f={f} m={{t:['En el sector bajó:','de 8,33 % a 7,49 %.'],y:264,yo:true,a:892}}/>
 <Persona f={f} n="Julián" c="#C9772B" y={350} a={926}/><div style={{position:'absolute',left:44*U,top:0}}><Puntitos f={f} a={926} b={946} y={367}/><Globo f={f} m={{t:['Entonces, ¿por qué','el mío subió?'],y:367,a:946}}/></div></div>
 <Cabeza escribe={f>870&&f<946}/></Telefono></Mundo>;

export const Sector:React.FC=()=>{const f=useCurrentFrame(),ini=r(f,170,184),l=r(f,1170,1186,SAL),noche=pulso(f,848,862,1078,1092);
 return <AbsoluteFill style={{background:'radial-gradient(120% 80% at 50% 65%,#fff 0,#f4f6f5 55%,#dfe6e3 100%)',overflow:'hidden'}}>
  <AbsoluteFill style={{background:'radial-gradient(90% 65% at 50% 60%,#1d4238 0,#0b1a17 58%,#050c0a 100%)',opacity:noche}}/>
  {f>=176&&f<306&&<Menu f={lin(f,[176,304],[234,364])} fy={324}/>}
  {f>=296&&f<482&&<Cifras f={f}/>}
  {f>=482&&f<866&&<Evol f={f}/>}
  {f>=852&&f<1028&&<Vuelta f={f}/>}
  {f<186&&<AbsoluteFill style={{opacity:1-ini,transform:`scale(${1+.12*ini})`,filter:ini>0?`blur(${14*ini}px)`:undefined}}><Grupo f={f}/></AbsoluteFill>}
  <Velo c="#f5f7f6" o={pulso(f,184,196,863,867)}/><Velo o={.97*pulso(f,850,862,1008,1020)}/>
  <Titulo f={f} a={186} b={300} t={['Mira todo','el sector.']} c={C.tinta}/>
  <Titulo f={f} a={306} b={480} t={['169 cooperativas.','Una sola pantalla.']} c={C.tinta}/>
  <Titulo f={f} a={TR+24} b={TM-4} t={['El riesgo bajó:','de 8,33 % a 7,49 %.']} c={C.tinta}/>
  <Titulo f={f} a={486} b={TR+20} t={['¿Hacia dónde','va el riesgo?']} c={C.tinta}/>
  <Titulo f={f} a={TM+2} b={850} t={['La mora también:','de 6,25 % a 5,63 %.']} c={C.tinta}/>
  <Titulo f={f} a={866} b={1016} t={['Rosa tenía','razón.']} c="#fff"/>
  <Frase f={f} a={1016} b={1090} t={['¿Y el tuyo,','sube o baja?']} y={675} s={136} c="#fff" paso={3} res="baja?"/>
  <Frase f={f} a={1086} b={1174} t={['Información','comparable para','decidir mejor.']} y={590} s={112} c={C.tinta} paso={3}/>
  <div style={{position:'absolute',left:0,width:1080,top:812,textAlign:'center',font:'600 44px Inter Display',letterSpacing:'-.01em',color:C.verde,opacity:pulso(f,1100,1114,1162,1174),transform:`translateY(${24*(1-r(f,1100,1116,SAL))}px)`}}>En línea con el CONPES 4051 de 2021.</div>
  {f>=1168&&<AbsoluteFill style={{alignItems:'center',justifyContent:'center'}}><Img src={staticFile('rec/logo.png')} style={{width:600,opacity:l,transform:`scale(${1.3-.3*l+.03*r(f,1186,1224,Easing.linear)})`,filter:`blur(${12*(1-l)}px)`}}/></AbsoluteFill>}
  <Audio src={staticFile('rec/sonido_sector.wav')}/>
 </AbsoluteFill>};
