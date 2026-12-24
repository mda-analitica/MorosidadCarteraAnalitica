// Introducciones de los videos 2 a 6: cada una con un mundo visual distinto. 180 cuadros (6 s) cada una.
import React from 'react';
import {AbsoluteFill,Audio,Easing,interpolate,random,staticFile,useCurrentFrame} from 'remotion';
import {U,W,H,C,cl,SAL,REB,r,pulso,cam,Mundo,caja,Telefono,Titulo,Pie,K} from './Recorrido';
import {Frase} from './Consejo';
import {Globo,Puntitos} from './ConsejoV2';
export const Noche:React.FC=()=><AbsoluteFill style={{background:'radial-gradient(90% 65% at 50% 60%,#1d4238 0,#0b1a17 58%,#050c0a 100%)'}}/>;
export const Velo:React.FC<{c?:string;o?:number}>=({c='#0a1815',o=.97})=><div style={{position:'absolute',left:0,top:0,width:1080,height:400,background:`linear-gradient(${c} 62%,${c}00)`,opacity:o}}/>;

// 2. Chat grupal: cada gerente opina distinto
const GENTE:[string,string,string,number,number][]=[['Marta','¿Cómo ven el riesgo este año?','#2A9D86',120,-20],['Julián','Aquí subió.','#C9772B',200,24],['Rosa','Aquí bajó bastante.','#5B6FB5',280,46],['Andrés','Yo lo veo igual.','#A34E72',360,64]];
const KG:K[]=[[0,213,222,2.28,5,8,-1,850],[90,213,214,2.4,2,-2,0,850],[180,213,206,2.52,0,0,0,850]];
export const Cabeza:React.FC<{escribe:boolean}>=({escribe})=><>
  <div style={{...caja(0,0,W,106),background:'#fff',borderBottom:`${U}px solid #dbe3e0`}}/>
  {['#2A9D86','#C9772B','#5B6FB5'].map((c,i)=><div key={i} style={{...caja(16+i*15,57,34,34),borderRadius:'50%',background:c,border:`${2*U}px solid #fff`,boxSizing:'border-box'}}/>)}
  <div style={{position:'absolute',left:92*U,top:53*U,font:`700 ${20*U}px Inter Display`,color:C.tinta,whiteSpace:'nowrap'}}>Gerentes del sector</div>
  <div style={{position:'absolute',left:92*U,top:78*U,font:`500 ${14*U}px Inter Display`,color:'#5E6E69',whiteSpace:'nowrap'}}>{escribe?'escribiendo…':'Marta, Julián, Rosa, Andrés y tú'}</div></>;
export const Grupo:React.FC<{f:number}>=({f})=>{const s=80*r(f,56,70)+70*r(f,84,98),b=r(f,116,130);return <><Noche/>
 <Mundo k={cam(f,KG)} style={{filter:b>0?`blur(${16*b}px)`:undefined,opacity:1-.72*b}}><Telefono><div style={{...caja(0,0,W,H),background:'#e9efec'}}/>
  <div style={{position:'absolute',left:0,top:-s*U,width:W*U,height:H*U}}>
   {GENTE.map(([n,t,c,y,a])=><React.Fragment key={n}><div style={{...caja(14,y+20,38,38),borderRadius:'50%',background:c,color:'#fff',font:`700 ${17*U}px/${38*U}px Inter Display`,textAlign:'center',transform:`scale(${r(f,a,a+12,REB)})`}}>{n[0]}</div>
    <div style={{position:'absolute',left:64*U,top:(y-2)*U,font:`700 ${14*U}px Inter Display`,color:c,opacity:r(f,a,a+8)}}>{n}</div>
    <div style={{position:'absolute',left:44*U,top:0,width:380*U}}><Globo f={f} m={{t:[t],y:y+17,a}}/></div></React.Fragment>)}
   <Globo f={f} m={{t:['¿Y en todo el sector?'],y:444,yo:true,a:90}}/></div>
  <Cabeza escribe={f>8&&f<88}/></Telefono></Mundo>
 <Velo o={.97*(1-b)}/><Titulo f={f} a={-60} b={124} t={['Todos opinan','sobre el riesgo.']} c="#fff"/>
 <Frase f={f} a={124} b={400} t={['¿Y qué dicen','los datos?']} y={675} s={132} c="#fff" paso={4} res="datos?"/></>};

// 3. Cien monedas: 64 llevan más de seis meses
export const Monedas:React.FC<{f:number;solo?:boolean}>=({f,solo})=>{return <><Noche/>
 <div style={{position:'absolute',inset:0,transformOrigin:'540px 800px',transform:`scale(${1+.05*interpolate(f,[60,190],[0,1],cl)})`}}>{Array.from({length:100},(_,i)=>{const col=i%10,fil=9-Math.floor(i/10),a=-34+i*.62+random('m'+i)*8,q=interpolate(f,[a,a+15],[0,1],{...cl,easing:Easing.bounce}),x=540+(col-4.5)*82,y=430+fil*82;
  const vieja=i<64,d=(col+(9-fil))*1.4,k=r(f,78+d,92+d),v=vieja?r(f,78+d,96+d,REB):0,giro=vieja?Math.cos(Math.PI*2*r(f,78+d,100+d)):1;
  return <div key={i} style={{position:'absolute',left:x-37,top:y-37-(1-q)*1150,width:74,height:74,borderRadius:'50%',transform:`scale(${(1+.07*v)*Math.max(.12,Math.abs(giro))},${1+.07*v})`,opacity:vieja?1:1-.84*k,background:'radial-gradient(circle at 34% 28%,#ffe9ae 0,#f0bf55 42%,#b9812a 100%)',boxShadow:`inset 0 0 0 5px #d99f3c,0 8px 18px rgba(0,0,0,.45)${v>0?`,0 0 ${26*v}px rgba(240,191,85,.55)`:''}`,color:'#7c5312',font:'700 38px/74px Inter Display',textAlign:'center'}}>$</div>})}</div>
 <Velo/>{!solo&&<><Titulo f={f} a={-60} b={78} t={['De cada $100 en mora','de consumo sin libranza…']} c="#fff"/><Titulo f={f} a={82} b={400} t={['$64 llevan más','de seis meses.']} c="#fff"/>
 <Pie f={f} a={96} b={400} t="Consumo sin libranza, septiembre de 2026"/></>}</>};

// 4. Pronóstico del clima de la cartera
export const Icono:React.FC<{t:number;f:number;s?:number}>=({t,f,s=84})=>{const sol=<g><circle cx={t==1?62:50} cy={t==1?36:50} r={t==1?19:23} fill="#ffd166"/>{Array.from({length:8},(_,i)=>{const a=i*Math.PI/4+f/50,x=t==1?62:50,y=t==1?36:50,R=t==1?25:31;return <line key={i} x1={x+R*Math.cos(a)} y1={y+R*Math.sin(a)} x2={x+(R+8)*Math.cos(a)} y2={y+(R+8)*Math.sin(a)} stroke="#ffd166" strokeWidth={5} strokeLinecap="round"/>})}</g>;
 const nube=(c:string,dy=0)=><path d={`M26 ${66+dy}a15 15 0 0 1 2-30 22 22 0 0 1 42-3 17 17 0 0 1 4 33z`} fill={c}/>;const ray=Math.sin(f*1.7)>-.55?1:.35;
 return <svg width={s} height={s} viewBox="0 0 100 100" style={{overflow:'visible'}}>{t<2&&sol}{t==1&&nube('#eef5f3',10)}{t==2&&nube('#dfe9e6',4)}{t>2&&nube(t==4?'#9fb3ad':'#cfdcd8',-6)}
 {t==3&&[34,50,66].map((x,i)=>{const q=(f/16+i*.33)%1;return <line key={x} x1={x-q*4} y1={68+q*16} x2={x-3-q*4} y2={78+q*16} stroke="#8fd3ff" strokeWidth={5} strokeLinecap="round" opacity={1-q*.7}/>})}
 {t==4&&<path d="M53 58L38 80h12l-5 18 20-25H53z" fill="#ffd166" opacity={ray}/>}</svg>};
const CLIMA:[string,string,number][]=[['Consumo con libranza','1,16 %',0],['Vivienda','3,78 %',1],['Comercial','5,77 %',2],['Consumo sin libranza','7,09 %',3],['Microcrédito','9,79 %',4]];
export const Clima:React.FC<{f:number;t1?:string[];mudo?:boolean}>=({f,mudo,t1=['Hoy, el clima de','la cartera.']})=>{const t=r(f,104,118),rel=f>104&&(f<107||f>111&&f<113)?.55:0;return <>
 <AbsoluteFill style={{background:'linear-gradient(#2f8f86,#1d6a68 45%,#143f42)'}}/><AbsoluteFill style={{background:'linear-gradient(#17262b,#1c3a3d 50%,#0d2224)',opacity:t}}/>
 {[0,1,2].map(i=><div key={i} style={{position:'absolute',left:-300+i*420+((f*(1.2+i*.5))%300),top:240+i*130,width:620,height:230,borderRadius:'50%',background:'radial-gradient(closest-side,rgba(255,255,255,.20),rgba(255,255,255,0))'}}/>)}
 {t>0&&Array.from({length:70},(_,i)=>{const q=(random('l'+i)+f*.045*(1+random('v'+i)*.5))%1;return <div key={i} style={{position:'absolute',left:random('x'+i)*1180-40-q*90,top:q*1500-80,width:3,height:64,borderRadius:3,background:'#bfe6ff',opacity:.28*t,transform:'rotate(4deg)'}}/>})}
 <div style={{position:'absolute',left:0,width:1080,top:326,textAlign:'center',color:'#fff'}}><div style={{font:'600 60px Inter Display',letterSpacing:'-.02em'}}>Medellín</div><div style={{font:'200 190px/1.02 Inter Display',letterSpacing:'-.05em'}}>5,32 %</div><div style={{font:'600 36px Inter Display',opacity:.88}}>Tasa de mora. Todo el país: 5,63 %</div></div>
 <div style={{position:'absolute',left:60,top:682,width:960,borderRadius:48,background:'rgba(255,255,255,.15)',boxShadow:'inset 0 0 0 2px rgba(255,255,255,.18)',padding:'10px 0'}}>
 {CLIMA.map(([n,v,ic],i)=>{const q=r(f,8+i*13,28+i*13,SAL),m=i==4?r(f,106,120,REB):0;return <div key={n} style={{display:'flex',alignItems:'center',height:106,margin:'0 14px',padding:'0 26px',borderRadius:34,opacity:q*(i<4?1-.55*t:1),transform:`translateY(${36*(1-q)}px) scale(${1+.045*m})`,background:`rgba(255,255,255,${.97*Math.min(1,m)})`,color:m>.5?C.tinta:'#fff',font:'600 44px Inter Display',letterSpacing:'-.015em'}}><Icono t={ic} f={f}/><div style={{marginLeft:30,flex:1}}>{n}</div><div style={{fontWeight:700,fontVariantNumeric:'tabular-nums'}}>{v}</div></div>})}</div>
 <AbsoluteFill style={{background:'#eaf6ff',opacity:rel}}/>
 {!mudo&&<><Titulo f={f} a={-60} b={104} t={t1} c="#fff"/><Titulo f={f} a={108} b={400} t={['Hay tormenta en','microcrédito.']} c="#fff"/>
 <Pie f={f} a={118} b={400} t="Mora por línea, septiembre de 2026"/></>}</>};

// 5. Iceberg: el promedio y lo que esconde
export const Iceberg:React.FC<{f:number;cif?:boolean;fijo?:number}>=({f,cif=true,fijo})=>{const fx=fijo!==undefined,b=fx?fijo:interpolate(f,[62,112],[0,1],{...cl,easing:Easing.bezier(.6,0,.2,1)}),y=-640*b,o=Math.sin(f/16)*5;
 return <><AbsoluteFill style={{background:'linear-gradient(#f4faf9,#cfe6e2 60%,#a9d3cc)'}}/><div style={{position:'absolute',left:0,top:y,width:1080,height:2300}}>
 <svg width={1080} height={2300} style={{position:'absolute',inset:0,overflow:'visible'}}><defs><linearGradient id="mar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A9D86"/><stop offset=".28" stopColor="#14564c"/><stop offset="1" stopColor="#04100e"/></linearGradient><linearGradient id="hie" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bdeee3"/><stop offset="1" stopColor="#2b7c6f"/></linearGradient></defs>
 <rect y={860} width={1080} height={1500} fill="url(#mar)"/>
 {Array.from({length:6},(_,i)=><polygon key={i} points={`${120+i*170},860 ${190+i*170},860 ${60+i*200},1900 ${-60+i*200},1900`} fill="#fff" opacity={.05+.03*Math.sin(f/14+i)}/>)}
 <g transform={`translate(0 ${o}) rotate(${Math.sin(f/22)*.7} 540 860)`}>
  <polygon points="130,860 950,860 1010,1080 930,1390 760,1650 560,1840 390,1700 190,1420 80,1100" fill="url(#hie)"/><polygon points="130,860 420,860 330,1180 190,1420 80,1100" fill="#fff" opacity={.20}/><polygon points="950,860 1010,1080 930,1390 760,1650 800,1180 720,860" fill="#04211c" opacity={.20}/><polygon points="330,1180 560,1840 390,1700 190,1420" fill="#04211c" opacity={.12}/>
  <polygon points="250,862 350,650 450,560 540,420 640,540 720,600 840,862" fill="#ffffff"/><polygon points="540,420 640,540 720,600 840,862 650,862 600,640" fill="#d4e7e3"/><polygon points="250,862 350,650 450,560 430,740 390,862" fill="#ecf5f3"/></g>
 <path d={`M0 ${862} ${Array.from({length:19},(_,i)=>`L${i*60} ${862+Math.sin(i*.9+f/7)*6}`).join(' ')} L1080 890 L0 890Z`} fill="#2A9D86" opacity={.75}/>
 {Array.from({length:22},(_,i)=>{const q=(random('b'+i)+f*.004*(1+random('w'+i)))%1;return <circle key={i} cx={60+random('c'+i)*960} cy={2200-q*1300} r={3+random('r'+i)*7} fill="#d9fff5" opacity={.22}/>})}</svg>
 <div style={{position:'absolute',left:0,width:1080,top:672+o,textAlign:'center',color:C.tinta,opacity:!cif?0:fx?1:1-r(f,82,94)}}><div style={{font:'700 96px/1 Inter Display',letterSpacing:'-.045em'}}>1,4 %</div><div style={{font:'600 34px Inter Display',color:'#4d5e59'}}>mora total</div></div>
 <div style={{position:'absolute',left:0,width:1080,top:1180+o,textAlign:'center',color:'#fff',opacity:!cif?0:fx?1:r(f,92,108),transform:`scale(${fx?1:.8+.2*r(f,92,114,REB)})`,textShadow:'0 6px 30px rgba(0,30,25,.45)'}}><div style={{font:'700 220px/1 Inter Display',letterSpacing:'-.05em'}}>{fx?'19 %':'19,19 %'}</div><div style={{font:'600 52px Inter Display',marginTop:8}}>en consumo sin libranza</div></div></div>
 {!fx&&<><Velo c="#0a2420" o={.97*r(f,84,100)}/><Titulo f={f} a={-60} b={82} t={['Tu mora','se ve bien.']} c={C.tinta}/><Titulo f={f} a={96} b={400} t={['Hasta que miras','debajo.']} c="#fff"/>
 {cif&&<Pie f={f} a={112} b={400} t="Caso real, septiembre de 2026"/>}</>}</>};

// 6. Dominó: la provisión detiene la caída
const ANG=[61,60,58,55,50,43,32,12];
export const Domino:React.FC<{f:number;fin?:number;mudo?:boolean}>=({f,fin=400,mudo})=>{const SU0=1060,h=300,t=44,s=88,x0=72,gol=74,imp=f>=gol?Math.exp(-(f-gol)/7)*Math.sin((f-gol)*1.5):0,q=r(f,84,100);
 return <><Noche/><div style={{position:'absolute',inset:0,transformOrigin:'780px 900px',transform:`translate(${imp*5}px,${imp*4}px) scale(${1+.05*r(f,0,74)+.03*q})`}}>
 <div style={{position:'absolute',left:-100,top:SU0,width:1300,height:500,background:'linear-gradient(#16342d,#07110f 70%)',borderTop:'3px solid #2f5a4f'}}/>
 {ANG.map((a,i)=>{const ini=8+i*8,k=interpolate(f,[ini,ini+10,gol+2],[0,Math.min(1,[.3,.32,.34,.37,.42,.5,.7,1][i]),1],{...cl,easing:Easing.in(Easing.quad)});return <div key={i} style={{position:'absolute',left:x0+i*s,top:SU0-h,width:t,height:h,borderRadius:8,background:i?'linear-gradient(90deg,#f7faf9,#c9d6d2)':'linear-gradient(90deg,#ffd98a,#e0a445)',transformOrigin:'100% 100%',transform:`rotate(${a*k}deg)`,boxShadow:'0 10px 30px rgba(0,0,0,.35)'}}><div style={{position:'absolute',left:6,right:6,top:h/2-1.5,height:3,background:'rgba(20,50,42,.28)'}}/></div>})}
 <div style={{position:'absolute',left:x0+8*s,top:SU0-380,width:118,height:380,borderRadius:16,background:'linear-gradient(90deg,#35bfa3,#1f7f6c)',boxShadow:`0 0 ${70*q}px rgba(143,227,207,.6),0 14px 40px rgba(0,0,0,.4)`,transform:`translateX(${imp*6}px)`,transformOrigin:'50% 100%'}}><div style={{position:'absolute',left:'50%',top:'50%',transform:'translate(-50%,-50%) rotate(-90deg)',font:'700 56px Inter Display',letterSpacing:'-.02em',color:'#fff',whiteSpace:'nowrap'}}>Provisión</div></div>
 {[[0,7],[1,5]].map(([c,n])=>Array.from({length:n},(_,i)=><div key={c+'-'+i} style={{position:'absolute',left:918+c*66,top:SU0-26-i*24+Math.abs(imp)*-3*(i+1)/3,width:62,height:26,borderRadius:'31px / 9px',background:'linear-gradient(90deg,#ffe3a0,#c98f35)',borderBottom:'3px solid #94651d',boxSizing:'border-box'}}/>))}
 </div>
 <div style={{position:'absolute',left:60,top:1096,font:'600 38px Inter Display',color:'#f0bf55',opacity:1-r(f,70,84)}}>Un crédito en mora</div>
 <div style={{position:'absolute',right:24,top:1096,width:330,textAlign:'right',font:'600 38px/1.15 Inter Display',color:'#ffe3a0',opacity:r(f,84,98)*(1-r(f,fin-10,fin))}}>El ahorro de tus asociados</div>
 {!mudo&&<><Titulo f={f} a={-60} b={78} t={['Cuando un crédito','deja de pagarse…']} c="#fff"/><Titulo f={f} a={82} b={fin} t={['¿qué protege el ahorro','de tus asociados?']} c="#fff"/></>}</>};

const LISTA=[Grupo,Monedas,Clima,Iceberg,Domino];
export const Intro:React.FC<{n:number}>=({n})=>{const f=useCurrentFrame(),E=LISTA[n-2];return <AbsoluteFill style={{overflow:'hidden',background:C.noche}}><E f={f}/><Audio src={staticFile(`rec/intro${n}.wav`)}/></AbsoluteFill>};
