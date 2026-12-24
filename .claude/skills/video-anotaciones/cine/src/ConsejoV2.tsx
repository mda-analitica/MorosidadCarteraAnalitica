// Video 1, versión 2: abre y cierra con la pregunta del consejo, y la responde. 100 BPM, 1206 cuadros (40,2 s).
import React from 'react';
import {AbsoluteFill,Audio,Easing,Img,interpolate,staticFile,useCurrentFrame} from 'remotion';
import {U,W,H,C,cl,SAL,REB,r,pulso,cam,Mundo,caja,Telefono,Titulo,Pie,K} from './Recorrido';
import {Frase,Menu,Elegir,Barras,Franja} from './Consejo';
import {P} from './puestos';
const lin=(f:number,a:number[],b:number[])=>interpolate(f,a,b,cl);

export type M={t:string[];y:number;yo?:boolean;a:number};
export const Globo:React.FC<{f:number;m:M}>=({f,m})=>{const q=r(f,m.a,m.a+12,REB);if(q<=0)return null;return <div style={{position:'absolute',top:m.y*U,[m.yo?'right':'left']:16*U,maxWidth:345*U,background:m.yo?C.verde:'#fff',color:m.yo?'#fff':C.tinta,font:`600 ${23.5*U}px/1.24 Inter Display`,letterSpacing:'-.012em',padding:`${12*U}px ${18*U}px ${13*U}px`,borderRadius:24*U,[m.yo?'borderBottomRightRadius':'borderBottomLeftRadius']:7*U,boxShadow:`0 ${3*U}px ${10*U}px rgba(12,30,26,.10)`,transform:`scale(${.6+.4*q})`,transformOrigin:m.yo?'100% 100%':'0 100%',opacity:Math.min(1,q*2),whiteSpace:'nowrap'}}>{m.t.map((l,i)=><div key={i}>{l}</div>)}</div>};
export const Puntitos:React.FC<{f:number;a:number;b:number;y:number;yo?:boolean}>=({f,a,b,y,yo})=>f<a||f>=b?null:<div style={{position:'absolute',top:y*U,[yo?'right':'left']:16*U,background:yo?C.verde:'#fff',borderRadius:24*U,padding:`${19*U}px ${20*U}px`,display:'flex',gap:7*U,transform:`scale(${r(f,a,a+8,REB)})`,transformOrigin:yo?'100% 100%':'0 100%'}}>{[0,1,2].map(i=><div key={i} style={{width:9*U,height:9*U,borderRadius:9*U,background:yo?'#fff':'#7C918A',opacity:.35+.65*Math.max(0,Math.sin((f-a)/3.2-i*.9))}}/>)}</div>;
const Chat:React.FC<{f:number;ms:M[];ks:K[];children?:React.ReactNode;style?:React.CSSProperties}>=({f,ms,ks,children,style})=><Mundo k={cam(f,ks)} style={style}><Telefono>
 <div style={{...caja(0,0,W,H),background:'#e9efec'}}/>
 <div style={{...caja(0,0,W,106),background:'#fff',borderBottom:`${U}px solid #dbe3e0`}}/>
 <div style={{...caja(18,54,40,40),borderRadius:'50%',background:C.mora,color:'#fff',font:`700 ${17*U}px/${40*U}px Inter Display`,textAlign:'center'}}>CA</div>
 <div style={{position:'absolute',left:70*U,top:53*U,font:`700 ${20*U}px Inter Display`,color:C.tinta,whiteSpace:'nowrap'}}>Consejo de administración</div>
 <div style={{position:'absolute',left:70*U,top:78*U,font:`500 ${14*U}px Inter Display`,color:'#5E6E69'}}>Reunión mañana, 8:00 a. m.</div>
 {ms.map((m,i)=><Globo key={i} f={f} m={m}/>)}{children}</Telefono></Mundo>;

const A1:M[]=[{t:['¿Cómo vamos en mora?'],y:122,a:-20},{t:['Vamos en 4,68 %.'],y:190,yo:true,a:32},{t:['¿Y eso es bueno o malo?'],y:258,a:76}];
const KA:K[]=[[0,213,222,2.28,5,-9,1,850],[70,213,216,2.36,3,-3,0,850],[100,213,211,2.44,1,2,0,850],[150,213,206,2.5,0,0,0,850]];
const A2:M[]=[{t:['¿Y eso es bueno o malo?'],y:122,a:600},{t:['Mejor que la mitad:','90 de las 169 tienen','más mora que nosotros.'],y:190,yo:true,a:676},{t:['Perfecto. Llévalo','a la reunión.'],y:318,a:728}];
const KB:K[]=[[640,213,206,2.5,4,8,-1,850],[676,213,218,2.36,2,3,0,850],[790,213,213,2.42,0,-3,0,850]];

const X0=66,PASO=(1080-2*X0)/169,BASE=1010,ESC=23;
export const Ranking:React.FC<{f:number}>=({f})=>{const sal=r(f,636,652),yo=P[78],q=r(f,552,588);
 const pos=(p:number[],i:number)=>{const k=r(f,550+(i%13),586+(i%13));return[X0+((p[0]-1)*(1-k)+(p[2]-1)*k)*PASO,(p[1]*(1-k)+p[3]*k)*ESC]};
 const[yx,yh]=[X0+(78*(1-q)+44*q)*PASO,(yo[1]*(1-q)+yo[3]*q)*ESC],en=r(f,474,488,REB),n=Math.round(79+(45-79)*q),mas=169-n;
 return <AbsoluteFill style={{opacity:r(f,444,454)*(1-sal),filter:sal>0?`blur(${14*sal}px)`:undefined}}>
  {P.map((p,i)=>{if(i==78)return null;const[x,h]=pos(p,i),g=r(f,446+i*.12,466+i*.12,SAL),der=x>yx,luz=der?r(f,494+(x-yx)/60,506+(x-yx)/60):0;return <div key={i} style={{position:'absolute',left:x,top:BASE-h*g,width:PASO-1.7,height:h*g,borderRadius:2,background:luz>.5?C.mora:'#8fa9a1',opacity:der?.45+.5*luz:.38}}/>})}
  <div style={{position:'absolute',left:X0,top:BASE+8,width:1080-2*X0,height:2,background:'#ffffff30'}}/>
  <div style={{position:'absolute',left:X0,top:BASE+22,font:'600 32px Inter Display',color:'#b9cbc5'}}>Más baja</div><div style={{position:'absolute',right:X0,top:BASE+22,font:'600 32px Inter Display',color:'#b9cbc5'}}>Más alta</div>
  <div style={{position:'absolute',left:yx-4,top:BASE-yh*r(f,456,474,SAL),width:PASO+6,height:yh*r(f,456,474,SAL),borderRadius:4,background:'#fff',boxShadow:`0 0 ${36*en}px ${C.brillo}`}}/>
  <div style={{position:'absolute',left:yx+2,top:BASE-yh-24,transform:`translate(-50%,-100%) scale(${en})`,transformOrigin:'50% 100%',background:'#fff',color:C.tinta,borderRadius:26,padding:'14px 30px 18px',textAlign:'center',whiteSpace:'nowrap',boxShadow:'0 20px 50px rgba(0,0,0,.5)'}}><div style={{font:'600 34px Inter Display',color:'#4d5e59'}}>CIDESA, puesto</div><div style={{font:'700 92px/1 Inter Display',letterSpacing:'-.04em',fontVariantNumeric:'tabular-nums'}}>{n}</div></div>
  <div style={{position:'absolute',left:0,width:1080,top:1112,textAlign:'center',font:'700 60px Inter Display',letterSpacing:'-.025em',color:C.brillo,opacity:r(f,498,512)*(1-pulso(f,544,552,582,594)),transform:`translateY(${24*(1-r(f,498,514,SAL))}px)`,fontVariantNumeric:'tabular-nums'}}>{mas} tienen más {q>.5?'riesgo':'mora'}</div>
 </AbsoluteFill>};

// La parte de la app va 1,7 veces más despacio (cuadros 143 a 672); lo demás conserva su ritmo.
export const DUR=1206;
const reloj=(x:number)=>x<143?x:x<672?143+(x-143)*313/529:x-216;
export const ConsejoV2:React.FC=()=>{const f=reloj(useCurrentFrame());
 const noche=Math.max(1-r(f,134,148),pulso(f,398,410,838,852)),l=r(f,934,950,SAL);
 return <AbsoluteFill style={{background:'radial-gradient(120% 80% at 50% 65%,#fff 0,#f4f6f5 55%,#dfe6e3 100%)',overflow:'hidden'}}>
  <AbsoluteFill style={{background:'radial-gradient(90% 65% at 50% 60%,#1d4238 0,#0b1a17 58%,#050c0a 100%)',opacity:noche}}/>
  {f<147&&<Chat f={f} ms={A1} ks={KA} style={{transform:`translateX(${-1500*r(f,132,146,Easing.in(Easing.cubic))}px)`}}><Puntitos f={f} a={18} b={32} y={190} yo/><Puntitos f={f} a={56} b={76} y={258}/><Puntitos f={f} a={104} b={160} y={326} yo/></Chat>}
  {f>=143&&f<224&&<Menu f={lin(f,[143,222],[240,364])}/>}
  {f>=214&&f<330&&<Elegir f={lin(f,[214,276,328],[356,494,588])}/>}
  {f>=320&&f<456&&<Barras f={lin(f,[320,396,454],[578,706,810])}/>}
  {f>=444&&f<654&&<Ranking f={f}/>}
  {f>=642&&f<792&&<Chat f={f} ms={A2} ks={KB} style={{opacity:r(f,642,654),transform:`translateY(${500*(1-r(f,642,664,SAL))+1500*r(f,774,791,Easing.in(Easing.cubic))}px)`}}><Puntitos f={f} a={660} b={676} y={190} yo/><Puntitos f={f} a={712} b={728} y={318}/></Chat>}
  <div style={{position:'absolute',left:0,top:0,width:1080,height:400,background:'linear-gradient(#f5f7f6 66%,#f5f7f600)',opacity:pulso(f,150,160,396,406)}}/>
  <div style={{position:'absolute',left:0,top:0,width:1080,height:400,background:`linear-gradient(#0a1815 62%,#0a181500)`,opacity:Math.max(1-r(f,132,144),pulso(f,398,408,444,454),pulso(f,646,656,776,788))*.97}}/>
  <div style={{position:'absolute',left:0,bottom:0,width:1080,height:210,background:'linear-gradient(#f5f7f600,#f5f7f6 48%)',opacity:pulso(f,352,362,394,404)}}/>
  <Titulo f={f} a={-60} b={142} t={['Tu consejo te va a','preguntar por la mora.']} c="#fff"/>
  <Titulo f={f} a={150} b={226} t={['Depende de con','quién te compares.']} c={C.tinta}/>
  <Titulo f={f} a={228} b={328} t={['Elige cooperativas','de tu tamaño.']} c={C.tinta}/>
  <Titulo f={f} a={332} b={402} t={['Mira tu mora','frente a la de ellas.']} c={C.tinta}/>
  <Titulo f={f} a={404} b={452} t={['Tercera','de cinco.']} c="#fff"/>
  <Titulo f={f} a={456} b={548} t={['¿Y en todo el país?','Puesto 79 de 169.']} c="#fff"/>
  <Titulo f={f} a={552} b={644} t={['Y en riesgo,','puesto 45.']} c="#fff"/>
  <Titulo f={f} a={656} b={782} t={['Ahora sí tienes','una respuesta.']} c="#fff"/>
  <Pie f={f} a={350} b={446} t="Tasa de mora, septiembre de 2026"/>
  <Franja f={f} a={512} b={552} y={1034} top={1262}/><Franja f={f} a={596} b={642} y={1315} top={1262}/>
  <Frase f={f} a={780} b={848} t={['¿Y la tuya,','en qué puesto está?']} y={675} s={112} c="#fff" paso={3} res="puesto"/>
  <Frase f={f} a={846} b={936} t={['Información','comparable para','decidir mejor.']} y={590} s={112} c={C.tinta} paso={3}/>
  <div style={{position:'absolute',left:0,width:1080,top:812,textAlign:'center',font:'600 44px Inter Display',letterSpacing:'-.01em',color:C.verde,opacity:pulso(f,860,874,924,936),transform:`translateY(${24*(1-r(f,860,876,SAL))}px)`}}>En línea con el CONPES 4051 de 2021.</div>
  {f>=930&&<AbsoluteFill style={{alignItems:'center',justifyContent:'center'}}><Img src={staticFile('rec/logo.png')} style={{width:600,opacity:l,transform:`scale(${1.3-.3*l+.03*r(f,950,990,Easing.linear)})`,filter:`blur(${12*(1-l)}px)`}}/></AbsoluteFill>}
  <Audio src={staticFile('rec/sonido2.wav')}/>
 </AbsoluteFill>};
