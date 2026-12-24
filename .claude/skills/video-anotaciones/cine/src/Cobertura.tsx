// Video 5: ¿estás preparado? Cobertura. Ejemplo real: CIDESA. 1584 cuadros (52,8 s).
import React from 'react';
import {AbsoluteFill,Audio,Easing,Img,interpolate,staticFile,useCurrentFrame} from 'remotion';
import {U,W,H,ST,C,cl,SAL,REB,r,pulso,cam,Mundo,caja,Telefono,Haz,Titulo,Pie,K} from './Recorrido';
import {Frase,Menu,Rec,Toque} from './Consejo';
import {Domino,Velo} from './Intros';
import {Cierre} from './Linea';
export const DURC=1584;
const lin=(f:number,a:number[],b:number[])=>interpolate(f,a,b,cl),e=W/450,img=(n:string)=>staticFile(`rec/xc${n}.png`);

// Elegir la cooperativa (CIDESA ya viene marcada)
const KS:K[]=[[380,213,330,1.8,10,22,-2,860],[408,213,520,2.44,3,6,-1,860],[438,213,600,2.5,0,0,0,860],[464,213,640,3.1,0,0,0,860]];
const Elige:React.FC<{f:number}>=({f})=><Mundo k={cam(f,KS)} style={{opacity:r(f,378,392)*(1-r(f,452,466)),filter:f>448?`blur(${18*r(f,448,466)}px)`:f<394?`blur(${14*(1-r(f,378,394))}px)`:undefined}}>
 <Telefono><Img src={img('p')} style={caja(0,24,W,798*e)}/></Telefono><Toque f={f} a={430} x={300*e} y={24+749*e}/></Mundo>;

const Pag:React.FC<{m?:string}>=({m='0'})=><><Img src={img('t')} style={{...caja(0,0,W,700),height:700*U+1}}/><Img src={img(m)} style={{...caja(0,700,W,420),height:420*U+1}}/><Img src={img('b')} style={caja(0,1120,W,480)}/></>;

// Tarjeta de cobertura total
const KA:K[]=[[458,213,300,1.6,10,22,-2,860],[490,190,392,2.44,3,6,-1,860],[560,176,392,2.62,0,-2,0,860]];
const Tarjeta:React.FC<{f:number}>=({f})=>{const al=r(f,494,512,REB),o=r(f,494,508);return <Mundo k={cam(f,KA)} style={{opacity:r(f,458,472)*(1-r(f,546,558)),filter:f<474?`blur(${14*(1-r(f,458,474))}px)`:f>544?`blur(${14*r(f,544,558)}px)`:undefined}}>
 <Telefono><div style={{position:'absolute',left:0,top:ST*U}}><Pag/></div><div style={{...caja(0,0,W,H),background:C.noche,opacity:.5*o}}/></Telefono>
 {o>0&&<div style={{position:'absolute',left:13*U,top:(294+ST)*U,transform:`translateZ(${20*al*U}px)`,opacity:Math.min(1,o*3)}}><Rec x={13} y={294} w={195} h={88} rad={17} style={{boxShadow:`0 ${12*U}px ${30*U}px rgba(0,0,0,.5)`}}><Pag/></Rec><Haz w={195} h={88} rad={17} t={r(f,498,540,Easing.linear)} op={pulso(f,496,502,532,542)}/></div>}</Mundo>};

// Cada moneda vale $5: 20 en riesgo, 31 en reserva
const Monton:React.FC<{f:number;a:number;x:number;n:number;c:string[];t:string;s:string;tc:string}>=({f,a,x,n,c,t,s,tc})=>{const cols=Math.ceil(n/10);return <>
 {Array.from({length:n},(_,i)=>{const k=Math.floor(i/10),j=i%10,q=lin(f,[a+i*.9,a+i*.9+9],[0,1]);return <div key={i} style={{position:'absolute',left:x+(k-cols/2)*112+4,top:1010-j*42-(1-q*q)*340,width:104,height:46,borderRadius:'52px / 15px',background:`linear-gradient(90deg,${c[0]},${c[1]})`,borderBottom:`6px solid ${c[2]}`,boxSizing:'border-box',opacity:Math.min(1,q*4)}}/>})}
 <div style={{position:'absolute',left:x-250,width:500,top:1080,textAlign:'center',color:tc,opacity:r(f,a+8,a+22),transform:`translateY(${24*(1-r(f,a+8,a+26,SAL))}px)`}}><div style={{font:'700 92px/1 Inter Display',letterSpacing:'-.035em'}}>{t}</div><div style={{font:'600 40px/1.4 Inter Display'}}>{s}</div></div></>};
const Montones:React.FC<{f:number}>=({f})=>{const s=r(f,634,648);return <div style={{position:'absolute',inset:0,opacity:r(f,550,560)*(1-s),filter:s>0?`blur(${14*s}px)`:undefined,transformOrigin:'540px 900px',transform:`scale(${1+.04*r(f,550,648,Easing.linear)})`}}>
 <Monton f={f} a={554} x={270} n={20} c={['#f0a58f','#c05a3f','#8c3a24']} t="$100" s="en riesgo" tc="#a8452b"/><Monton f={f} a={578} x={760} n={31} c={['#8fdcc8','#2a9d86','#1b6656']} t="$155" s="en reserva" tc="#1f7565"/></div>};

// Historia de la cobertura y líneas de crédito
const PT=[[78.6,953.7],[106.5,961.1],[133.1,916.1],[160.5,960.5],[188.4,1041.7],[213.6,925.1],[241.1,910.4],[268.1,917.9],[295.6,904.5],[322.4,927.2],[349.8,890.6],[377.7,881.4]];
const PC=[[71,923.3],[99.7,929.7],[126.7,906.8],[155.2,971.3],[183.4,1053.7],[209.5,921.1],[237.6,891.2],[264.8,908.1],[293.5,903.6],[320.9,895.4],[349.3,891.2],[377.7,891.7]];
const Etq:React.FC<{x:number;y:number;s:number;t:string;c?:string}>=({x,y,s,t,c=C.verde})=><div style={{position:'absolute',left:x*U,top:y*U,transform:`translate(-50%,-50%) scale(${s})`,background:c,color:'#fff',font:`700 ${17*U}px/${27*U}px Inter Display`,padding:`0 ${10*U}px`,borderRadius:14*U,whiteSpace:'nowrap'}}>{t}</div>;
const Viva:React.FC<{f:number;a:number;b:number;P:number[][];v:string;h:string;ini?:string;fin:string;yf:number}>=({f,a,b,P,v,h,ini,fin,yf})=>{const q=lin(f,[a,b],[0,11]),i=Math.min(10,Math.floor(q)),d=q-i,x=P[i][0]+(P[i+1][0]-P[i][0])*d,y=P[i][1]+(P[i+1][1]-P[i][1])*d,o=pulso(f,a-4,a,b+16,b+30);return <>
 <Img src={img(h)} style={caja(0,700,W,420)}/><div style={{...caja(60,862,x+(q>=11?7:0)-60,202),overflow:'hidden'}}><Img src={img(v)} style={caja(-60,-162,W,420)}/></div>
 {[[11,.22],[5,1]].map(([k,z])=><div key={k} style={{position:'absolute',left:(x-k)*U,top:(y-k)*U,width:2*k*U,height:2*k*U,borderRadius:'50%',background:C.verde,opacity:z*o}}/>)}
 {ini&&<Etq x={98} y={1006} s={r(f,a+8,a+22,REB)} t={ini} c="#5E6E69"/>}<Etq x={362} y={yf} s={r(f,b,b+14,REB)} t={fin}/></>};
const T1=690,O1=728,L1=[748,824],T2=914,O2=952,L2=[970,1034],S1=560,S2=890;
const KB:K[]=[[640,213,300,1.8,10,20,-2,860],[676,213,396,2.46,3,6,-1,860],[730,213,400,2.52,1,-2,0,860],[890,213,404,2.58,0,2,0,860],[950,213,400,2.52,1,-2,0,860],[1106,213,404,2.58,0,2,0,860],[1164,213,402,2.46,2,-4,0,860],[1240,213,402,2.5,0,0,0,860],[1340,213,402,2.58,0,2,0,860]];
const BA=[[1236,28.5,257.5],[1272,28.5,264.75],[1429.5,28,241],[1465,28,264.75]];
const Informe:React.FC<{f:number}>=({f})=>{const sc=S1+(S2-S1)*r(f,1112,1162),foco=pulso(f,1240,1254,1322,1334),al=r(f,1240,1256,REB)*(1-r(f,1322,1334));
 const capa=(n:string,a:number,b:number)=>{const o=r(f,a+3,a+8);return o>0&&f<b+10&&<Img src={img(n)} style={{...caja(0,700,W,420),opacity:o}}/>};
 return <Mundo k={cam(f,KB)} style={{opacity:r(f,640,654),filter:f<656?`blur(${14*(1-r(f,640,656))}px)`:undefined,transform:`translateY(${1500*r(f,1328,1344,Easing.in(Easing.cubic))}px)`}}>
 <Telefono><div style={{position:'absolute',left:0,top:(ST-sc)*U}}><Pag/>
  {capa('1',T1,O1)}
  {f>O1+3&&<div style={{opacity:r(f,O1+3,O1+9)}}><Viva f={f} a={L1[0]} b={L1[1]} P={PT} v="2" h="5" ini="129,92 %" fin="155,41 %" yf={958}/></div>}
  {capa('4',T2,O2)}
  {f>O2+3&&<div style={{opacity:r(f,O2+3,O2+9)}}><Viva f={f} a={L2[0]} b={L2[1]} P={PC} v="3" h="6" fin="80,88 %" yf={922}/></div>}
  {f<1240&&BA.map(([by,h,w],k)=>{const a=1172+(k%2)*8,g=r(f,a,a+32,SAL),o=r(f,a+20,a+32);return <React.Fragment key={k}><div style={{...caja(90+w*g,by,w*(1-g)+.6,h),background:'#fff'}}/><div style={{...caja(90+w+.6,by,413-90-w,h),background:'#fff',opacity:1-o}}/></React.Fragment>})}</div>
  <div style={{...caja(0,0,W,H),background:C.noche,opacity:.5*foco}}/></Telefono>
  {al>.01&&<div style={{position:'absolute',left:20*U,top:(1265+ST-sc)*U,transform:`translateZ(${20*al*U}px)`,opacity:Math.min(1,al*3)}}><Rec x={20} y={1265} w={394} h={42} rad={13} style={{boxShadow:`0 ${12*U}px ${30*U}px rgba(0,0,0,.5)`}}><Pag/></Rec><Haz w={394} h={42} rad={13} t={r(f,1244,1288,Easing.linear)} op={pulso(f,1242,1248,1278,1288)}/></div>}
  <Toque f={f} a={T1} x={213} y={774+ST-S1}/><Toque f={f} a={O1} x={150} y={801+ST-S1}/><Toque f={f} a={T2} x={213} y={774+ST-S1}/><Toque f={f} a={O2} x={150} y={856+ST-S1}/></Mundo>};

export const Cobertura:React.FC=()=>{const f=useCurrentFrame(),s0=r(f,250,264),noche=pulso(f,1334,1348,1448,1462),z=.2*r(f,96,184,Easing.linear)+.8*r(f,178,214);
 return <AbsoluteFill style={{background:'radial-gradient(120% 80% at 50% 65%,#fff 0,#f4f6f5 55%,#dfe6e3 100%)',overflow:'hidden'}}>
  <AbsoluteFill style={{background:'radial-gradient(90% 65% at 50% 60%,#1d4238 0,#0b1a17 58%,#050c0a 100%)',opacity:noche}}/>
  {f>=256&&f<390&&<Menu f={lin(f,[256,386],[234,364])} fy={606}/>}
  {f>=378&&f<468&&<Elige f={f}/>}
  {f>=458&&f<560&&<Tarjeta f={f}/>}
  {f>=550&&f<650&&<Montones f={f}/>}
  {f>=640&&f<1346&&<Informe f={f}/>}
  {f<266&&<AbsoluteFill style={{opacity:1-s0,filter:s0>0?`blur(${14*s0}px)`:undefined}}><AbsoluteFill style={{transformOrigin:'1090px 960px',transform:`scale(${1+.25*z})`}}><Domino f={f} fin={178}/></AbsoluteFill><Titulo f={f} a={184} b={260} t={['Una reserva:','la provisión.']} c="#fff"/></AbsoluteFill>}
  <Velo c="#f5f7f6" o={pulso(f,264,276,1340,1346)}/>
  <Titulo f={f} a={266} b={452} t={['Veamos un','ejemplo real.']} c={C.tinta}/>
  <Titulo f={f} a={458} b={636} t={['Por cada $100 en riesgo,','tiene $155 en reserva.']} c={C.tinta} s={84}/>
  <Titulo f={f} a={642} b={774} t={['¿Y siempre ha sido así?','Mira su historia.']} c={C.tinta}/>
  <Titulo f={f} a={778} b={890} t={['Hoy es más alta que','hace once meses.']} c={C.tinta}/>
  <Titulo f={f} a={894} b={1004} t={['Ahora mira solo los créditos','de mayor riesgo: C, D y E.']} c={C.tinta} s={74}/>
  <Titulo f={f} a={1008} b={1110} t={['Ahí tiene $81','por cada $100.']} c={C.tinta}/>
  <Titulo f={f} a={1114} b={1230} t={['¿Y qué crédito está','mejor cubierto con','su propia provisión?']} c={C.tinta} s={76} y={56}/>
  <Titulo f={f} a={1234} b={1334} t={['El comercial:','$89 por cada $100.']} c={C.tinta}/>
  <Pie f={f} a={474} b={546} t="CIDESA, septiembre de 2026"/><Pie f={f} a={1250} b={1330} t="CIDESA, septiembre de 2026"/>
  <Frase f={f} a={1344} b={1450} t={['¿Y en tu cooperativa,','cuál está mejor','cubierto?']} y={675} s={104} c="#fff" paso={4} res="cubierto?"/>
  <Cierre f={f} a={1446}/>
  <Audio src={staticFile('rec/sonido_cobertura.wav')}/>
 </AbsoluteFill>};
