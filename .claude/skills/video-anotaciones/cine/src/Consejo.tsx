// Video 1 de la serie: "Tu consejo te va a preguntar por la mora". 100 BPM, 1236 cuadros (41,2 s).
import React from 'react';
import {AbsoluteFill,Audio,Easing,Img,interpolate,staticFile,useCurrentFrame} from 'remotion';
import {U,W,H,ST,C,cl,SU,SAL,REB,r,pulso,cam,Mundo,caja,Telefono,Haz,Titulo,Pie,K} from './Recorrido';
import {P} from './puestos';
const img=(n:string)=>staticFile(`rec/${n}.png`);
const CORT=[[0,420],[420,765],[765,1087],[1087,1367]];
export const Pag:React.FC<{p:string}>=({p})=><>{CORT.map(([a,b],i)=><Img key={i} src={img(p+i)} style={{...caja(0,a,W,b-a),height:(b-a)*U+1}}/>)}</>;
export const Rec:React.FC<{x:number;y:number;w:number;h:number;rad:number;style?:React.CSSProperties;children:React.ReactNode}>=({x,y,w,h,rad,style,children})=>
 <div style={{position:'relative',width:w*U,height:h*U,borderRadius:rad*U,overflow:'hidden',background:'#fff',...style}}><div style={{position:'absolute',left:-x*U,top:-y*U}}>{children}</div></div>;
// Frase cinética centrada: cada palabra llega desenfocada.
export const Frase:React.FC<{f:number;a:number;b:number;t:string[];y:number;s:number;c:string;paso?:number;peso?:number;res?:string}>=({f,a,b,t,y,s,c,paso=5,peso=700,res})=>{if(f<a||f>b)return null;let n=0;const o=r(f,b-12,b);
 return <div style={{position:'absolute',left:40,width:1000,top:y,transform:`translateY(-50%) scale(${1+.03*r(f,a,b,Easing.linear)+.08*o})`,textAlign:'center',font:`${peso} ${s}px/1.08 Inter Display`,letterSpacing:'-.035em',color:c,opacity:1-o,filter:o>0?`blur(${14*o}px)`:undefined}}>
 {t.map((l,i)=><div key={i}>{l.split(' ').map((p,j,z)=>{const q=r(f,a+n*paso,a+n++*paso+22,SAL);return <span key={j} style={{display:'inline-block',whiteSpace:'pre',opacity:q,color:p.replace('.','')===res?C.brillo:undefined,filter:`blur(${18*(1-q)}px)`,transform:`translateY(${46*(1-q)}px) scale(${1.12-.12*q})`}}>{p+(j<z.length-1?' ':'')}</span>})}</div>)}</div>};
export const Toque:React.FC<{f:number;a:number;x:number;y:number}>=({f,a,x,y})=>f<a-8||f>a+34?null:<div style={{position:'absolute',left:x*U,top:y*U,transform:`translateZ(${26*U}px)`}}>
 {[0,1].map(i=>{const q=r(f,a+i*7,a+24+i*7,SAL);return <div key={i} style={{position:'absolute',left:-36*U*q,top:-36*U*q,width:72*U*q,height:72*U*q,borderRadius:'50%',border:`${2.5*U}px solid ${C.mora}`,boxSizing:'border-box',opacity:1-q}}/>})}
 <div style={{position:'absolute',left:-12*U,top:-12*U,width:24*U,height:24*U,borderRadius:'50%',background:C.mora,opacity:.85*pulso(f,a-8,a-2,a+16,a+26),transform:`scale(${1.6-.6*r(f,a-8,a+4)})`}}/></div>;
const e=W/450; // las capturas de 450 px se ajustan al ancho del teléfono

// 3. Menú
const CM:K[]=[[236,213,430,1.35,10,-30,4,900],[292,213,440,1.62,6,-14,1.5,880],[336,213,474,2.3,2,-3,0,860],[366,213,474,3.4,0,0,0,860]];
export const Menu:React.FC<{f:number;fy?:number}>=({f,fy=438})=>{const sub=r(f,300,316,REB),k=cam(f,CM);k[2]+=(fy-438)*e*r(f,292,336);return <Mundo k={k} style={{opacity:r(f,232,246)*(1-r(f,352,364)),transform:`translateY(${700*(1-r(f,232,268,SAL))}px)`,filter:f>348?`blur(${18*r(f,348,364)}px)`:undefined}}>
 <Telefono><Img src={img('inicio')} style={caja(0,24,W,e*1000)}/><div style={{...caja(0,0,W,H),background:C.noche,opacity:.34*sub}}/></Telefono>
 <div style={{position:'absolute',left:16*e*U,top:(24+fy*e)*U,transform:`translateZ(${(2+22*sub)*U}px)`,opacity:sub>.01?1:0}}>
  <Rec x={16*e} y={fy*e} w={418*e} h={72*e} rad={17} style={{boxShadow:`0 ${18*sub*U}px ${38*sub*U}px rgba(7,17,15,.45)`}}><Img src={img('inicio')} style={caja(0,0,W,e*1000)}/></Rec>
  <Haz w={418*e} h={72*e} rad={17} t={r(f,308,346,Easing.linear)} op={pulso(f,306,310,340,350)}/></div>
 <Toque f={f} a={328} x={250} y={24+(fy+36)*e}/></Mundo>};

// 4. Selección
const MARCAS=[384,408,432,456,480];
const CS:K[]=[[356,213,300,1.9,8,22,-2,860],[388,190,316,2.42,5,10,-1,850],[496,196,316,2.56,3,4,0,850],[526,196,560,2.6,4,-8,1,850],[552,213,600,2.5,2,-2,0,850],[584,213,640,3.3,0,0,0,850]];
export const Elegir:React.FC<{f:number}>=({f})=>{let n=0;MARCAS.forEach((m,i)=>{if(f>=m)n=i});const y=24;
 const fila=(t:number,fy:number,w=230)=>{const o=pulso(f,t-1,t+3,t+10,t+22);return o<=0?null:<div style={{...caja(34*e,y+(fy-14)*e,w*e,28*e),borderRadius:8*U,background:C.mora,opacity:.26*o}}/>};
 return <Mundo k={cam(f,CS)} style={{opacity:r(f,354,370)*(1-r(f,574,588)),filter:f>570?`blur(${18*r(f,570,588)}px)`:f<372?`blur(${14*(1-r(f,354,372))}px)`:undefined}}>
 <Telefono><div style={{...caja(0,y,W,798*e),overflow:'hidden'}}>{[1,2,3,4,5].map(i=><Img key={i} src={img('g'+i)} style={{...caja(0,0,W,798*e),opacity:i==1||i-1<n?1:i-1==n?r(f,MARCAS[n]-1,MARCAS[n]+4):0}}/>)}</div>
  {MARCAS.map(t=><React.Fragment key={t}>{fila(t,280)}</React.Fragment>)}</Telefono>
 {f>=508&&f<560&&<div style={{position:'absolute',left:32*e*U,top:(y+577*e)*U,transform:`translateZ(${18*r(f,510,524,REB)*(1-r(f,544,556))*U}px)`,opacity:pulso(f,508,512,548,558)}}>
  <Rec x={32*e} y={577*e} w={240*e} h={30*e} rad={9} style={{boxShadow:`0 ${10*U}px ${26*U}px rgba(12,30,26,.4)`}}><Img src={img('g5')} style={caja(0,0,W,798*e)}/></Rec><Haz w={240*e} h={30*e} rad={9} t={r(f,514,544,Easing.linear)} op={pulso(f,512,516,538,548)}/></div>}
 <Toque f={f} a={562} x={308*e} y={y+745*e}/></Mundo>};

// 5. Barras de mora
const BAR=[[868.1,186],[896.6,169],[925,147.8],[953.5,128.6],[982,55]],SC=640;
const CB:K[]=[[576,213,420,1.7,14,20,-3,850],[634,213,330,2.5,12,-12,2,830],[700,213,322,2.56,4,6,-1,830],[790,213,318,2.62,0,0,0,830],[812,213,318,3.2,0,0,0,830]];
export const Barras:React.FC<{f:number}>=({f})=>{const sc=SC*r(f,584,632),v=ST-sc,foco=r(f,712,726),pop=r(f,714,730,REB);const g=(i:number)=>r(f,634+(4-i)*7,662+(4-i)*7,SAL);
 return <Mundo k={cam(f,CB)} style={{opacity:r(f,576,590)*(1-r(f,796,810)),filter:f>794?`blur(${16*r(f,794,810)}px)`:f<592?`blur(${14*(1-r(f,576,592))}px)`:undefined}}>
 <Telefono><div style={{position:'absolute',left:0,top:v*U}}><Pag p="bl"/>
  {BAR.map(([y,w],i)=><React.Fragment key={i}><div style={{...caja(173.5,y,w*g(i),22),background:i==2?C.mora:'#7C918A'}}/>
   <div style={{...caja(173.5+w+4,y,44,22),overflow:'hidden',opacity:r(f,652+(4-i)*7,664+(4-i)*7)}}><div style={{position:'absolute',left:-(173.5+w+4)*U,top:-y*U}}><Pag p="b"/></div></div></React.Fragment>)}</div>
  <div style={{...caja(0,0,W,H),background:C.noche,opacity:.88*foco}}/></Telefono>
 {pop>0&&<div style={{position:'absolute',left:40*U,top:(919+v)*U,transform:`translateZ(${16*pop*U}px)`,opacity:Math.min(1,pop*3)}}><Rec x={40} y={919} w={366} h={34} rad={11} style={{boxShadow:`0 ${14*U}px ${34*U}px rgba(0,0,0,.55),0 0 ${26*U}px ${C.mora}66`}}><Pag p="b"/></Rec>
  <Haz w={366} h={34} rad={11} t={r(f,724,764,Easing.linear)} op={pulso(f,722,726,756,768)}/></div>}</Mundo>};

// 6. Las 169, ordenadas por mora y luego por riesgo
const X0=66,PASO=(1080-2*X0)/169,BASE=1010,ESC=23;
const Puesto:React.FC<{f:number}>=({f})=>{const sal=r(f,984,1002),yo=P[78];
 const pos=(p:number[],i:number)=>{const q=r(f,900+(i%13),936+(i%13));return[X0+((p[0]-1)*(1-q)+(p[2]-1)*q)*PASO,(p[1]*(1-q)+p[3]*q)*ESC]};
 const [yx,yh]=pos(yo,0),en=r(f,850,866,REB),q=r(f,900,936),n=Math.round(79+(45-79)*q);
 return <AbsoluteFill style={{opacity:r(f,800,812)*(1-sal),filter:sal>0?`blur(${14*sal}px)`:undefined}}>
  {P.map((p,i)=>{if(i==78)return null;const[x,h]=pos(p,i),g=r(f,806+i*.2,830+i*.2,SAL);return <div key={i} style={{position:'absolute',left:x,top:BASE-h*g,width:PASO-1.7,height:h*g,borderRadius:2,background:'#8fa9a1',opacity:.62-.24*en}}/>})}
  <div style={{position:'absolute',left:X0,top:BASE+8,width:1080-2*X0,height:2,background:'#ffffff30'}}/>
  <div style={{position:'absolute',left:X0,top:BASE+22,font:'600 32px Inter Display',color:'#b9cbc5'}}>Más baja</div><div style={{position:'absolute',right:X0,top:BASE+22,font:'600 32px Inter Display',color:'#b9cbc5'}}>Más alta</div>
  <div style={{position:'absolute',left:yx-4,top:BASE-yh*r(f,820,846,SAL),width:PASO+6,height:yh*r(f,820,846,SAL),borderRadius:4,background:C.brillo,boxShadow:`0 0 ${36*en}px ${C.mora}`}}/>
  <div style={{position:'absolute',left:yx+2,top:BASE-yh-24,transform:`translate(-50%,-100%) scale(${en})`,transformOrigin:'50% 100%',background:'#fff',color:C.tinta,borderRadius:26,padding:'14px 30px 18px',textAlign:'center',whiteSpace:'nowrap',boxShadow:'0 20px 50px rgba(0,0,0,.5)'}}><div style={{font:'600 34px Inter Display',color:'#4d5e59'}}>CIDESA</div><div style={{font:'700 92px/1 Inter Display',letterSpacing:'-.04em',fontVariantNumeric:'tabular-nums'}}>{n}</div></div>
 </AbsoluteFill>};
export const Franja:React.FC<{f:number;a:number;b:number;y:number;top?:number}>=({f,a,b,y,top=1200})=>{const o=pulso(f,a,a+12,b-9,b),k=2.42/U;return o<=0?null:<div style={{position:'absolute',left:540,top,opacity:o,transform:`translate(-50%,-50%) translateY(${30*(1-r(f,a,a+16,SAL))}px) scale(${k})`,width:397*U,height:44*U}}><Rec x={15} y={y} w={397} h={44} rad={12} style={{position:'relative'}}><Pag p="b"/></Rec></div>};

// 1 y 2: fondo de 169 puntos, uno por cooperativa
const Puntos:React.FC<{f:number}>=({f})=><>{P.map((_,i)=>{const x=60+(i%13)*80,y=70+Math.floor(i/13)*101,d=Math.hypot(x-540,y-675),o=.10+.13*Math.max(0,Math.sin(d/90-f/9)),en=r(f,d/22,d/22+20);return <div key={i} style={{position:'absolute',left:x-4,top:y-4,width:8,height:8,borderRadius:4,background:C.brillo,opacity:o*en}}/>})}</>;

const Cierre:React.FC<{f:number}>=({f})=>{const l=r(f,1170,1190,SAL);return <>
 <Frase f={f} a={1072} b={1172} t={['Información','comparable para','decidir mejor.']} y={590} s={112} c={C.tinta} paso={4}/>
 <div style={{position:'absolute',left:0,width:1080,top:812,textAlign:'center',font:'600 44px Inter Display',letterSpacing:'-.01em',color:C.verde,opacity:pulso(f,1096,1112,1160,1172),transform:`translateY(${24*(1-r(f,1096,1114,SAL))}px)`}}>En línea con el CONPES 4051 de 2021.</div>
 <AbsoluteFill style={{alignItems:'center',justifyContent:'center'}}><Img src={img('logo')} style={{width:600,opacity:l,transform:`scale(${1.3-.3*l+.03*r(f,1190,1236,Easing.linear)})`,filter:`blur(${12*(1-l)}px)`}}/></AbsoluteFill></>};

export const Consejo:React.FC=()=>{const f=useCurrentFrame();
 const noche=Math.max(1-r(f,226,250),pulso(f,708,726,1056,1074));
 return <AbsoluteFill style={{background:'radial-gradient(120% 80% at 50% 65%,#fff 0,#f4f6f5 55%,#dfe6e3 100%)',overflow:'hidden'}}>
  <AbsoluteFill style={{background:'radial-gradient(90% 65% at 50% 55%,#17352e 0,#0b1a17 55%,#050c0a 100%)',opacity:noche}}/>
  {f<250&&<AbsoluteFill style={{opacity:1-r(f,222,244)}}><Puntos f={f}/></AbsoluteFill>}
  {f>=994&&f<1074&&<AbsoluteFill style={{opacity:pulso(f,994,1010,1056,1070)}}><Puntos f={f-960}/></AbsoluteFill>}
  <Frase f={f} a={4} b={118} t={['Tu consejo','te va a preguntar','por la mora.']} y={675} s={122} c="#fff" res="mora"/>
  <Frase f={f} a={120} b={236} t={['“Nuestra mora es del']} y={430} s={70} c="#cfe0da" peso={600}/>
  <Frase f={f} a={126} b={236} t={['4,68 %”']} y={610} s={270} c="#fff"/>
  <Frase f={f} a={166} b={236} t={['¿Eso es bueno','o malo?']} y={900} s={104} c={C.brillo}/>
  {f>=230&&f<366&&<Menu f={f}/>}{f>=354&&f<590&&<Elegir f={f}/>}{f>=576&&f<812&&<Barras f={f}/>}{f>=800&&f<1004&&<Puesto f={f}/>}
  <div style={{position:'absolute',left:0,top:0,width:1080,height:400,background:'linear-gradient(#f5f7f6 66%,#f5f7f600)',opacity:pulso(f,244,262,706,720)}}/>
  <div style={{position:'absolute',left:0,top:0,width:1080,height:400,background:`linear-gradient(${C.noche} 62%,${C.noche}00)`,opacity:pulso(f,708,724,796,812)*.96}}/>
  <div style={{position:'absolute',left:0,bottom:0,width:1080,height:210,background:'linear-gradient(#f5f7f600,#f5f7f6 48%)',opacity:pulso(f,632,646,704,716)}}/>
  <Titulo f={f} a={250} b={360} t={['Depende de con','quién te compares.']} c={C.tinta}/>
  <Titulo f={f} a={372} b={502} t={['Elige tu grupo.']} c={C.tinta}/>
  <Titulo f={f} a={506} b={582} t={['Elige tu cooperativa.']} c={C.tinta}/>
  <Titulo f={f} a={600} b={712} t={['Frente a cooperativas','de tu tamaño.']} c={C.tinta}/>
  <Titulo f={f} a={718} b={802} t={['En la mitad','de su grupo.']} c="#fff"/>
  <Titulo f={f} a={822} b={902} t={['Puesto 79 de 169','en mora.']} c="#fff"/>
  <Titulo f={f} a={910} b={992} t={['Puesto 45 de 169','en riesgo.']} c="#fff"/>
  <Pie f={f} a={640} b={796} t="Tasa de mora, septiembre de 2026"/>
  <Franja f={f} a={856} b={908} y={1034}/><Franja f={f} a={934} b={990} y={1315}/>
  <Frase f={f} a={998} b={1068} t={['Ahora sí tienes','una respuesta','para tu consejo.']} y={675} s={118} c="#fff" paso={3}/>
  {f>=1060&&<Cierre f={f}/>}
  <Audio src={staticFile('rec/sonido1.wav')}/>
 </AbsoluteFill>};
