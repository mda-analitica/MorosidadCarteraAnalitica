// Recorrido cinematográfico del informe. 100 BPM: 1 tiempo = 18 cuadros, 1 compás = 72.
// Coordenadas de página en px CSS de la captura; U = px de maquetación por px CSS (siempre se reduce, nunca se amplía).
import React from 'react';
import {AbsoluteFill,Audio,Easing,Img,interpolate,staticFile,useCurrentFrame} from 'remotion';
export const U=4,W=427,H=900,ST=40;
export const C={noche:'#07110f',tinta:'#1C2321',verde:'#1B4B3D',mora:'#2A9D86',claro:'#F3F5F4',brillo:'#8FE3CF'};
export const cl={extrapolateLeft:'clamp',extrapolateRight:'clamp'} as const;
export const SU=Easing.bezier(.45,0,.15,1),SAL=Easing.bezier(.16,1,.3,1),REB=Easing.bezier(.2,1.35,.35,1);
export const r=(f:number,a:number,b:number,e=SU)=>interpolate(f,[a,b],[0,1],{...cl,easing:e});
export const pulso=(f:number,a:number,b:number,c:number,d:number)=>interpolate(f,[a,b,c,d],[0,1,1,0],{...cl,easing:SU});
const img=(n:string)=>staticFile(`rec/${n}.png`);
export type K=number[];
export const cam=(f:number,ks:K[],lin:number[]=[])=>{let i=0;while(i<ks.length-2&&f>=ks[i+1][0])i++;const a=ks[i],b=ks[i+1];
 const t=interpolate(f,[a[0],b[0]],[0,1],{...cl,easing:lin.includes(a[0])?Easing.inOut(Easing.sin):SU});return a.map((v,j)=>v+(b[j]-v)*t)};
export const Mundo:React.FC<{k:number[];per?:number;children:React.ReactNode;style?:React.CSSProperties}>=({k,per=2200,children,style})=>{
 const [,cx,cy,z,rx,ry,rz,sy]=k;return <AbsoluteFill style={{perspective:per,perspectiveOrigin:`540px ${sy}px`,...style}}>
 <div style={{position:'absolute',left:0,top:0,transformOrigin:'0 0',transformStyle:'preserve-3d',transform:`translate(540px,${sy}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale3d(${z/U},${z/U},${z/U}) translate(${-cx*U}px,${-cy*U}px)`}}>{children}</div></AbsoluteFill>};
export const caja=(x:number,y:number,w:number,h:number):React.CSSProperties=>({position:'absolute',left:x*U,top:y*U,width:w*U,height:h*U});
const CORT=[[0,470],[470,900],[900,1240],[1240,1630]];
// Página "Cartera del sector" a resolución completa; p='c' es la versión sin línea ni barras.
const Pagina:React.FC<{p:string}>=({p})=><>{CORT.map(([a,b],i)=><Img key={i} src={img(p+i)} style={{...caja(0,a,W,b-a),height:(b-a)*U+1}}/>)}</>;
const Recorte:React.FC<{x:number;y:number;w:number;h:number;rad?:number;p?:string;style?:React.CSSProperties;children?:React.ReactNode}>=({x,y,w,h,rad=18,p='s',style,children})=>
 <div style={{position:'absolute',width:w*U,height:h*U,borderRadius:rad*U,overflow:'hidden',background:'#fff',...style}}><div style={{position:'absolute',left:-x*U,top:-y*U}}>{p=='s'||p=='c'?<Pagina p={p}/>:<Img src={img(p)} style={{...caja(0,0,450,p=='x'?0:1000)}}/>}</div>{children}</div>;
export const Telefono:React.FC<{children:React.ReactNode;canto?:number}>=({children,canto=1})=><>
 {[0,1,2,3,4,5].map(i=><div key={i} style={{...caja(-11,-11,W+22,H+22),borderRadius:62*U,opacity:i==5?1:canto,background:i==5?'#15181a':i%2?'#7d8486':'#4b5254',transform:`translateZ(${(i-6)*5*U/2}px)`,boxShadow:i==0?`0 ${60*U}px ${90*U}px rgba(12,30,26,.35)`:undefined}}/>)}
 <div style={{...caja(0,0,W,H),borderRadius:51*U,overflow:'hidden',background:C.claro}}>{children}</div>
 <div style={{...caja(W/2-56,11,112,28),borderRadius:14*U,background:'#000'}}/></>;
export const Haz:React.FC<{w:number;h:number;rad:number;t:number;op:number}>=({w,h,rad,t,op})=>op<.01?null:<svg width={w*U} height={h*U} style={{position:'absolute',inset:0,overflow:'visible',opacity:op,filter:`drop-shadow(0 0 ${5*U}px ${C.mora})`}}>
 {[[3.2,C.mora],[1.3,'#eafff9']].map(([s,c],i)=><rect key={i} width={w*U} height={h*U} rx={rad*U} fill="none" stroke={c as string} strokeWidth={(s as number)*U} strokeLinecap="round" pathLength={1} strokeDasharray=".2 .8" strokeDashoffset={-t}/>)}</svg>;

// —— Datos de la captura (px CSS) ——
const PT=[[10,13.365],[39.334,17.179],[67.722,81.719],[97.057,48.969],[126.391,67.606],[152.887,65.799],[182.221,93.372],[210.609,123.887],[239.943,101.84],[268.331,137.071],[297.666,143.189],[327,171.962]].map(([x,y])=>[x*.94889+69.393,y*.94889+650.336]);
const LAR=PT.slice(1).map((p,i)=>Math.hypot(p[0]-PT[i][0],p[1]-PT[i][1])),TOT=LAR.reduce((a,b)=>a+b,0);
const cabeza=(t:number)=>{let d=t*TOT,i=0;while(i<LAR.length-1&&d>LAR[i]){d-=LAR[i];i++}const q=Math.min(1,d/LAR[i]);return[PT[i][0]+(PT[i+1][0]-PT[i][0])*q,PT[i][1]+(PT[i+1][1]-PT[i][1])*q]};
const BAR=[[193.1,1014.1],[42.6,1045.2],[32.9,1076.4],[29.5,1107.6],[6.8,1138.8]];
const MORA={x:218.7,y:226,w:193.3,h:106.5};

const CAM:K[]=[
 // f, cx, cy, zoom, rotX, rotY, rotZ, y en pantalla
 [0,213,330,2.56,0,0,0,800],[66,213,326,2.64,0,0,0,800],[100,312,322,4.15,10,-26,3,830],[186,312,320,4.3,7,-14,1.5,830],
 [232,213,440,1.24,8,-20,2,940],[338,213,440,1.3,4,16,-1.5,940],
 [388,PT[0][0]+46,PT[0][1]-46,5,16,24,-3,850],[492,PT[11][0]-34,PT[11][1]-56,4.5,10,-14,2,850],[534,213,640,2.57,0,0,0,790],[574,213,640,2.6,0,0,0,790],
 [622,213,537,2.62,18,-14,2,790],[740,213,537,2.76,6,10,-1,790],[762,213,537,2.6,4,-50,0,790]];
const Principal:React.FC<{f:number}>=({f})=>{
 const k=cam(f,CAM,[388]);
 const scroll=90*r(f,342,388)+470*r(f,574,612);
 const y0=ST-scroll;
 const lampara=interpolate(f,[2,5,7,10],[0,1,.55,1],cl);
 const px=interpolate(f,[10,24,30,46,52,68],[110,110,300,120,120,315],{...cl,easing:SU}),py=interpolate(f,[10,24,30,46,52,68],[90,90,170,400,400,279],{...cl,easing:SU});
 const rad=interpolate(f,[52,70],[125,150],cl);
 const osc=.955*(1-r(f,196,222)),fijo=r(f,68,88);
 const alza=r(f,88,102,REB)*(1-r(f,184,202)),flota=Math.sin((f-100)/11)*2.4*alza,z=(34*alza+flota)*U;
 const linea=r(f,396,490,Easing.inOut(Easing.sin)),cab=cabeza(linea);
 const crece=(i:number)=>r(f,608+i*5,634+i*5,SAL);
 const foco=pulso(f,642,656,734,748),pop=r(f,644,660,REB)*(1-r(f,734,748));
 const fan=r(f,222,256,SAL)*(1-r(f,340,364));
 const vis=y0;
 const lado=(s:number)=>({position:'absolute' as const,left:0,top:0,transformStyle:'preserve-3d' as const,transformOrigin:`${W/2*U}px ${H/2*U}px`,transform:`translate3d(${s*fan*400*U}px,${fan*20*U}px,${-fan*190*U-60*U}px) rotateY(${-s*fan*20}deg)`,opacity:fan>0?1:0});
 const d='M'+PT.map(p=>`${p[0]*U},${p[1]*U}`).join('L');
 return <Mundo k={k} style={{transform:`translateX(${-1500*r(f,742,760,Easing.in(Easing.cubic))}px)`,filter:f>742?`blur(${10*r(f,742,754)}px)`:undefined}}>
  {fan>0&&<><div style={lado(-1)}><Telefono><Img src={img('inicio')} style={caja(0,24,W,W/450*1000)}/></Telefono></div>
  <div style={lado(1)}><Telefono><div style={{position:'absolute',top:(ST-470)*U}}><Pagina p="s"/></div></Telefono></div></>}
  <Telefono canto={r(f,198,214)}>
   <div style={{position:'absolute',left:0,top:y0*U}}>
    <Pagina p={f<342?'s':'c'}/>
    {f>=342&&<svg width={W*U} height={900*U} style={{position:'absolute',left:0,top:0,overflow:'visible'}}>
      <path d={d} fill="none" stroke={C.verde} strokeWidth={2.9*U} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1-linea} opacity={linea>0?1:0}/></svg>}
    {f>=600&&BAR.map(([w,y],i)=><React.Fragment key={i}>
      <div style={{...caja(155.1,y,w*crece(i),24.1),background:i?'#7C918A':C.mora}}/>
      <div style={{position:'absolute',left:(155.1+w+4)*U,top:y*U,width:60*U,height:24*U,overflow:'hidden',opacity:r(f,624+i*5,636+i*5)}}><div style={{position:'absolute',left:-(155.1+w+4)*U,top:-y*U}}><Pagina p="s"/></div></div></React.Fragment>)}
    {/* sala a oscuras: foco circular que busca y luego luz con la forma de la tarjeta */}
    {osc>.001&&<div style={{position:'absolute',left:-40*U,top:-60*U,width:(W+80)*U,height:1000*U,opacity:(1-fijo)*osc/.955,background:`radial-gradient(circle ${rad*U}px at ${(px+40)*U}px ${(py+60)*U}px, rgba(7,17,15,${.955*(1-lampara)}) 0, rgba(7,17,15,${.955*(1-lampara)}) 40%, rgba(7,17,15,.955) 100%)`}}/>}
    {osc>.001&&fijo>0&&<div style={{...caja(MORA.x-4,MORA.y-4,MORA.w+8,MORA.h+8),borderRadius:24*U,boxShadow:`0 0 ${30*U}px ${1200*U}px ${C.noche}`,opacity:fijo*osc}}/>}
    {alza>.02&&<div style={{...caja(MORA.x-7,MORA.y-7,MORA.w+14,MORA.h+14),borderRadius:25*U,background:'#0b1714',opacity:Math.min(1,alza*2.5)*osc/.955}}/>}
   </div>
   {foco>0&&<div style={{...caja(-10,-10,W+20,H+20),background:C.noche,opacity:.86*foco}}/>}
  </Telefono>
  {f>=60&&f<204&&<div style={{position:'absolute',left:MORA.x*U,top:(MORA.y+vis)*U,transformStyle:'preserve-3d',transform:`translateZ(${z+2}px)`,opacity:fijo}}>
    <Recorte {...MORA} style={{boxShadow:`${-8*alza*U}px ${20*alza*U}px ${40*alza*U}px rgba(0,0,0,${.6*alza})`}}><div style={{position:'absolute',inset:0,background:'linear-gradient(200deg,rgba(255,255,255,0) 55%,rgba(7,17,15,.13))',opacity:alza}}/></Recorte>
    <Haz w={MORA.w} h={MORA.h} rad={18} t={r(f,106,134,Easing.linear)+.62*r(f,138,178,Easing.linear)} op={pulso(f,104,109,168,180)}/></div>}
  {f>=392&&f<576&&<>
    <div style={{position:'absolute',left:cab[0]*U,top:(cab[1]+vis)*U,transform:`translateZ(${3*U}px)`,opacity:pulso(f,392,398,520,536)}}>
      <div style={{position:'absolute',left:-17*U,top:-17*U,width:34*U,height:34*U,borderRadius:'50%',background:`radial-gradient(${C.mora}aa,${C.mora}00 68%)`,transform:`scale(${1+.18*Math.sin(f/4)})`}}/>
      <div style={{position:'absolute',left:-5*U,top:-5*U,width:10*U,height:10*U,borderRadius:'50%',background:'#fff',border:`${2.6*U}px solid ${C.mora}`,boxSizing:'border-box'}}/></div>
    {[['8,33 %',PT[0],398,3,-20],['7,49 %',PT[11],488,3,-43]].map(([t,p,i,dx,dy]:any)=><div key={t} style={{position:'absolute',left:(p[0]+dx)*U,top:(p[1]+vis+dy)*U,transform:`translate(-50%,-50%) translateZ(${10*U}px) scale(${r(f,i,i+14,REB)})`,background:C.tinta,color:'#fff',font:`700 ${15*U}px Inter Display`,letterSpacing:'-.01em',padding:`${5*U}px ${10*U}px`,borderRadius:13*U,whiteSpace:'nowrap',boxShadow:`0 ${8*U}px ${18*U}px rgba(12,30,26,.3)`}}>{t}</div>)}</>}
  {f>=640&&pop>0&&<div style={{position:'absolute',left:26*U,top:(1007+vis)*U,transform:`translateZ(${10*pop*U}px)`,opacity:Math.min(1,pop*3)}}>
    <Recorte x={26} y={1007} w={378} h={38} rad={10} style={{boxShadow:`0 ${14*U}px ${34*U}px rgba(0,0,0,.55),0 0 ${26*U}px ${C.mora}66`}}/>
    <Haz w={378} h={38} rad={10} t={r(f,654,690,Easing.linear)} op={pulso(f,652,656,680,692)}/></div>}
 </Mundo>};

const LCAM:K[]=[[708,235,610,3.3,10,44,-4,820],[776,200,455,2.95,8,30,-3,820],[806,225,262,2.4,0,0,0,780],[852,225,258,2.46,0,0,0,780],[876,225,258,1.7,0,0,0,780]];
const Lista:React.FC<{f:number}>=({f})=>{const k=cam(f,LCAM,[708]);const sub=r(f,800,816,REB)*(1-r(f,846,860)),toque=r(f,816,842,SAL);
 return <Mundo k={k} style={{transform:`translateX(${1500*(1-r(f,708,730,SAL))}px)`,opacity:1-r(f,858,874),filter:f>856?`blur(${16*r(f,856,874)}px)`:undefined}}>
  <div style={{...caja(0,0,450,705),borderRadius:40*U,overflow:'hidden',boxShadow:`0 ${40*U}px ${90*U}px rgba(12,30,26,.28)`,background:C.claro}}><Img src={img('elegir')} style={caja(0,0,450,1000)}/>
  <div style={{position:'absolute',inset:0,background:C.noche,opacity:.32*sub}}/></div>
  <div style={{position:'absolute',left:16*U,top:192*U,transform:`translateZ(${24*sub*U}px)`,opacity:sub>.01?1:0}}><Recorte p="elegir" x={16} y={192} w={418} h={52} rad={17} style={{boxShadow:`0 ${16*sub*U}px ${36*sub*U}px rgba(12,30,26,.4)`}}/>
   <Haz w={418} h={52} rad={17} t={r(f,808,846,Easing.linear)} op={pulso(f,806,810,838,848)}/>
   {f>=814&&[0,1].map(i=>{const q=r(f,816+i*7,840+i*7,SAL);return <div key={i} style={{position:'absolute',left:190*U,top:26*U,width:0,height:0}}><div style={{position:'absolute',left:-34*U*q,top:-34*U*q,width:68*U*q,height:68*U*q,borderRadius:'50%',border:`${2.5*U}px solid ${C.mora}`,boxSizing:'border-box',opacity:1-q}}/></div>})}
   <div style={{position:'absolute',left:178*U,top:14*U,width:24*U,height:24*U,borderRadius:'50%',background:C.mora,opacity:.85*pulso(f,808,814,836,846),transform:`scale(${1.5-.5*toque})`}}/></div>
 </Mundo>};

// Foto de grupo: vuelve una pieza de cada escena, saluda y deja solo el logo.
const PIEZAS:any[]=[
 [{x:14.5,y:511,w:397.5,h:355},268,232,1.12,-5,-700,-500],[{x:14.5,y:928,w:397.5,h:258},812,205,1.14,4,1700,-300],[{x:14.5,y:226,w:193.5,h:106.5},225,520,1.4,4,-600,700],
 [{...MORA},835,470,1.5,-4,1800,600],[{p:'inicio',x:16,y:324,w:418,h:72},290,865,1.18,-3,-700,1500],[{p:'inicio',x:16,y:438,w:418,h:72},800,985,1.18,3,1700,1700],[{p:'elegir',x:16,y:192,w:418,h:52},440,1150,1.5,-2,540,2000]];
const Cierre:React.FC<{f:number}>=({f})=>{const logo=r(f,910,926,SAL),va=r(f,930,958,Easing.in(Easing.cubic));
 return <AbsoluteFill style={{perspective:1800}}>
  <AbsoluteFill style={{background:`radial-gradient(circle at 50% 50%,#fff 0,#ffffff00 52%)`,opacity:logo}}/>
  <AbsoluteFill style={{transformStyle:'preserve-3d',transform:`rotateX(${7*(1-r(f,848,920))}deg) scale(${1.07-.07*r(f,848,920)})`}}>
  {PIEZAS.map(([b,x,y,e,g,ix,iy],i)=>{const a=848+i*4,q=r(f,a,a+22,Easing.bezier(.3,1.2,.4,1)),dx=x-540,dy=y-675;if(f<a||va>=1)return null;
   return <div key={i} style={{position:'absolute',left:ix+(x-ix)*q+dx*1.6*va,top:iy+(y-iy)*q+dy*1.6*va,opacity:(1-.12*logo)*(1-va),filter:`blur(${8*(1-Math.min(1,q))+10*va}px)`,transform:`translateZ(${va*300+i}px) rotate(${g+g*5*(1-q)}deg) scale(${e/U*(1.15-.15*q)}) translate(-50%,-50%)`,transformOrigin:'0 0'}}>
    <Recorte {...b} style={{position:'relative',boxShadow:`0 ${22*U}px ${46*U}px rgba(12,30,26,.24)`}}/></div>})}</AbsoluteFill>
  <AbsoluteFill style={{alignItems:'center',justifyContent:'center'}}><div style={{position:'absolute',width:900,height:380,background:'radial-gradient(closest-side,#f8faf9 45%,#f8faf900)',opacity:logo}}/>
   <Img src={img('logo')} style={{position:'absolute',width:600,opacity:logo,transform:`scale(${1.35-.35*logo+.03*r(f,926,1008,Easing.linear)})`,filter:`blur(${12*(1-logo)}px)`}}/></AbsoluteFill>
 </AbsoluteFill>};

export const Titulo:React.FC<{f:number;a:number;b:number;t:string[];c:string;s?:number;y?:number}>=({f,a,b,t,c,s:tam=88,y=84})=>{if(f<a||f>b)return null;let n=0;const s=r(f,b-10,b);
 return <div style={{position:'absolute',left:30,width:1020,top:y,textAlign:'center',font:`700 ${tam}px/1.06 Inter Display`,letterSpacing:'-.035em',color:c,opacity:1-s,transform:`translateY(${-18*s}px)`,filter:s>0?`blur(${8*s}px)`:undefined}}>
 {t.map((l,i)=><div key={i}>{l.split(' ').map((p,j)=>{const q=r(f,a+n*3,a+n++*3+20,SAL);return <span key={j} style={{display:'inline-block',whiteSpace:'pre',opacity:q,filter:`blur(${14*(1-q)}px)`,transform:`translateY(${40*(1-q)}px)`}}>{p+(j<l.split(' ').length-1?' ':'')}</span>})}</div>)}</div>};
export const Pie:React.FC<{f:number;a:number;b:number;t:string}>=({f,a,b,t})=>{const o=pulso(f,a,a+12,b-9,b);return o<=0?null:<div style={{position:'absolute',left:0,width:1080,top:1252,textAlign:'center',opacity:o,transform:`translateY(${24*(1-r(f,a,a+16,SAL))}px)`}}><span style={{display:'inline-block',background:'#1C2321',border:'1.5px solid #ffffff2e',borderRadius:40,padding:'14px 34px',font:'600 36px Inter Display',color:'#fff'}}>{t}</span></div>};

export const Recorrido:React.FC=()=>{const f=useCurrentFrame(),h=f-36; // h: reloj de las escenas 5 y 6
 const noche=Math.max(1-r(f,196,224),pulso(f,640,656,734,748));
 const velo=pulso(f,372,392,566,584);
 return <AbsoluteFill style={{background:'radial-gradient(120% 80% at 50% 65%,#fff 0,#f4f6f5 55%,#dfe6e3 100%)',overflow:'hidden'}}>
  <AbsoluteFill style={{background:'radial-gradient(90% 65% at 50% 62%,#17352e 0,#0b1a17 55%,#050c0a 100%)',opacity:noche}}/>
  {f<760&&<Principal f={f}/>}{h>=708&&h<876&&<Lista f={h}/>}{h>=848&&<Cierre f={h}/>}
  <div style={{position:'absolute',left:0,top:0,width:1080,height:400,background:`linear-gradient(${C.noche} 62%,${C.noche}00)`,opacity:noche*.96}}/>
  <div style={{position:'absolute',left:0,top:0,width:1080,height:400,background:'linear-gradient(#f5f7f6 66%,#f5f7f600)',opacity:velo}}/>
  <div style={{position:'absolute',left:0,top:0,width:1080,height:400,background:'linear-gradient(#f5f7f6 66%,#f5f7f600)',opacity:pulso(h,722,736,848,862)}}/>
  <div style={{position:'absolute',left:0,bottom:0,width:1080,height:210,background:'linear-gradient(#f5f7f600,#f5f7f6 48%)',opacity:pulso(f,494,510,564,578)}}/>
  <Titulo f={f} a={10} b={98} t={['¿Dónde está la mora','de las cooperativas?']} c="#fff"/>
  <Titulo f={f} a={108} b={204} t={['El 5,63 % de la','cartera está en mora.']} c="#fff"/>
  <Titulo f={f} a={222} b={350} t={['169 cooperativas.','Una sola app.']} c={C.tinta}/>
  <Titulo f={f} a={388} b={572} t={['El riesgo','viene bajando.']} c={C.tinta}/>
  <Titulo f={f} a={644} b={746} t={['El 63 % está en','consumo sin libranza.']} c="#fff"/>
  <Titulo f={h} a={726} b={860} t={['Ahora busca','la tuya.']} c={C.tinta}/>
  <Pie f={f} a={126} b={202} t="0,23 puntos menos que en agosto de 2026"/>
  <Pie f={f} a={500} b={572} t="Tasa de riesgo, octubre de 2025 a septiembre de 2026"/>
  <Pie f={f} a={654} b={746} t="Participación en el saldo en mora"/>
  <Pie f={h} a={800} b={858} t="Escribe su sigla o elígela de la lista"/>
  <Audio src={staticFile('rec/sonido.wav')}/>
 </AbsoluteFill>};
