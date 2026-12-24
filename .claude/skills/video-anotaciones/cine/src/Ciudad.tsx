// Video 6: el clima de tu ciudad. Ejemplo: Medellín. 1842 cuadros (61,4 s).
import React from 'react';
import {AbsoluteFill,Audio,Easing,Img,interpolate,random,staticFile,useCurrentFrame} from 'remotion';
import {U,W,H,ST,C,cl,SAL,REB,r,pulso,cam,Mundo,caja,Telefono,Haz,Titulo,Pie,K} from './Recorrido';
import {Frase,Menu,Rec,Toque} from './Consejo';
import {Clima,Icono,Noche,Velo} from './Intros';
import {Hoja} from './Sector';
import {Cierre} from './Linea';
export const DURD=1842;
const lin=(f:number,a:number[],b:number[])=>interpolate(f,a,b,cl),e=W/450,img=(n:string)=>staticFile(`rec/xd${n}.png`);
const Pag:React.FC=()=><>{[0,1,2,3,4].map(j=><Img key={j} src={img(''+j)} style={{...caja(0,j*600,W,600),height:(j<4?600:300)*U+1}}/>)}</>;
const entra=(f:number,a:number,b:number):React.CSSProperties=>({opacity:r(f,a,a+14)*(1-r(f,b-14,b)),filter:f<a+16?`blur(${14*(1-r(f,a,a+16))}px)`:f>b-18?`blur(${18*r(f,b-18,b)}px)`:undefined});

// Página del sector con todo el país: se toca Editar
const KP:K[]=[[366,213,330,1.8,10,20,-2,860],[396,213,380,2.44,3,6,-1,860],[424,240,370,2.6,0,0,0,860],[436,270,330,3.1,0,0,0,860]];
const Pais:React.FC<{f:number}>=({f})=><Mundo k={cam(f,KP)} style={entra(f,364,434)}><Telefono><div style={{position:'absolute',left:0,top:ST*U}}><Hoja p="m"/></div></Telefono><Toque f={f} a={412} x={366} y={183+ST}/></Mundo>;

// Elegir la ciudad en la lista
const TM=460,D0=484,D1=508,TC=526,TQ=548,TV=568;
const KF:K[]=[[424,213,330,1.8,10,20,-2,860],[456,213,384,2.44,3,6,-1,860],[TC,213,430,2.52,0,-3,0,860],[TV-8,213,470,2.5,0,0,0,860],[590,213,500,3,0,0,0,860]];
const Filtro:React.FC<{f:number}>=({f})=>{const F=(n:string,o=1)=><Img src={img(n)} style={{...caja(0,0,W,798*e),opacity:o}}/>,d=interpolate(f,[D0,D1],[0,1],{...cl,easing:Easing.inOut(Easing.cubic)}),L=[38,375,374,203].map(v=>v*e),bl=6*Math.sin(Math.PI*d);
 const lista=(n:string,y:number)=><div style={{...caja(0,y,L[2],L[3]),overflow:'hidden'}}><Img src={img(n)} style={{...caja(-L[0],-L[1],W,798*e),filter:bl>.2?`blur(${bl}px)`:undefined}}/></div>;
 return <Mundo k={cam(f,KF)} style={entra(f,424,592)}><Telefono><div style={{...caja(0,24,W,798*e)}}>{F('f0')}{f>TM+3&&F('f1',r(f,TM+3,TM+8))}{f>=D1&&F('f2')}
  {d>0&&d<1&&<div style={{...caja(L[0],L[1],L[2],L[3]),overflow:'hidden',background:'#fff'}}>{lista('f1',-L[3]*d*1.0)}{lista('f2',L[3]*(1-d))}</div>}
  {f>TC+3&&F('f3',r(f,TC+3,TC+7))}{f>TQ&&F('f4',r(f,TQ,TQ+7))}</div></Telefono>
  <Toque f={f} a={TM} x={200*e} y={24+359*e}/><Toque f={f} a={TC} x={110*e} y={24+529*e}/><Toque f={f} a={TV} x={308*e} y={24+512*e}/></Mundo>};

// Tasa de mora de la ciudad
const KA:K[]=[[582,213,300,1.6,10,22,-2,860],[616,230,360,2.44,3,6,-1,860],[690,250,356,2.64,0,-2,0,860]];
const Cifra:React.FC<{f:number}>=({f})=>{const al=r(f,620,638,REB),o=r(f,620,634);return <Mundo k={cam(f,KA)} style={entra(f,582,692)}>
 <Telefono><div style={{position:'absolute',left:0,top:ST*U}}><Pag/></div><div style={{...caja(0,0,W,H),background:C.noche,opacity:.5*o}}/></Telefono>
 {o>0&&<div style={{position:'absolute',left:219.5*U,top:(227+ST)*U,transform:`translateZ(${20*al*U}px)`,opacity:Math.min(1,o*3)}}><Rec x={219.5} y={227} w={193.6} h={107} rad={18} style={{boxShadow:`0 ${12*U}px ${30*U}px rgba(0,0,0,.5)`}}><Pag/></Rec><Haz w={193.6} h={107} rad={18} t={r(f,624,668,Easing.linear)} op={pulso(f,622,628,658,668)}/></div>}</Mundo>};

// Dos termómetros con la misma escala (0 a 8 %)
const Termo:React.FC<{f:number;a:number;x:number;v:number;c:string;n:string;t:string}>=({f,a,x,v,c,n,t})=>{const q=r(f,a,a+34,SAL),h=520*v/8*q,o=r(f,a+18,a+32);return <>
 <div style={{position:'absolute',left:x-46,top:440,width:92,height:560,borderRadius:46,background:'#e3eae7',boxShadow:'inset 0 0 0 5px #cbd6d2'}}/>
 {[0,1,2,3,4,5,6,7].map(i=><div key={i} style={{position:'absolute',left:x+60,top:970-i*65,width:i%2?18:30,height:4,borderRadius:2,background:'#b4c2bd'}}/>)}
 <div style={{position:'absolute',left:x-26,top:972-h,width:52,height:h+60,borderRadius:26,background:c}}/><div style={{position:'absolute',left:x-78,top:942,width:156,height:156,borderRadius:'50%',background:c,boxShadow:'inset 0 0 0 10px rgba(255,255,255,.22),0 18px 40px rgba(28,50,43,.22)'}}/>
 <div style={{position:'absolute',left:x-240,width:480,top:1118,textAlign:'center',color:c,opacity:o,transform:`translateY(${20*(1-o)}px)`}}><div style={{font:'700 88px/1 Inter Display',letterSpacing:'-.035em'}}>{t}</div><div style={{font:'600 42px/1.4 Inter Display',color:C.tinta}}>{n}</div></div></>};
const Termos:React.FC<{f:number}>=({f})=><div style={{position:'absolute',inset:0,...entra(f,682,790),transformOrigin:'540px 900px',transform:`scale(${1+.04*r(f,682,790,Easing.linear)})`}}><Termo f={f} a={690} x={300} v={5.32} c="#2A9D86" n="Medellín" t="5,3 %"/><Termo f={f} a={704} x={760} v={5.63} c="#C9772B" n="Todo el país" t="5,6 %"/></div>;

// Mora y riesgo por línea: la barra clara es la mora
const BX=168.0,BA:number[][]=[[1340.0, 14.5, 319.25], [1354.5, 14.25, 328.25], [1377.0, 14.5, 277.5], [1391.5, 14.0, 318.25], [1414.0, 14.5, 257.0], [1428.5, 14.0, 264.75], [1451.0, 14.5, 226.25], [1465.5, 14.0, 225.75], [1488.0, 14.25, 185.75], [1502.25, 14.25, 201.25]];
const S1=640,S2=1040,FIL=[[0,900,984],[8,996,1082]];
const KB:K[]=[[780,213,300,1.8,10,20,-2,860],[816,213,396,2.46,3,6,-1,860],[900,213,400,2.5,0,-2,0,860],[990,213,404,2.56,0,2,0,860],[1090,213,404,2.6,0,-2,0,860]];
const Lineas:React.FC<{f:number}>=({f})=>{const sc=S1+(S2-S1)*r(f,796,838),foco=pulso(f,900,914,1082,1094);return <Mundo k={cam(f,KB)} style={entra(f,780,1100)}>
 <Telefono><div style={{position:'absolute',left:0,top:(ST-sc)*U}}><Pag/>
  {f<896&&BA.map(([y,h,x1],i)=>{const a=838+Math.floor(i/2)*5,g=r(f,a,a+30,SAL),o=r(f,a+20,a+32),w=x1-BX;return <React.Fragment key={i}><div style={{...caja(BX+w*g,y-.7,w*(1-g)+.6,h+1.4),background:'#fff'}}/><div style={{...caja(x1+.6,y-.7,410-x1,h+1.4),background:'#fff',opacity:1-o}}/></React.Fragment>})}</div>
  <div style={{...caja(0,0,W,H),background:C.noche,opacity:.5*foco}}/></Telefono>
 {FIL.map(([i,a,b])=>{const al=r(f,a,a+16,REB)*(1-r(f,b,b+12)),y=BA[i][0]-6,h=BA[i][1]+BA[i+1][1]+12;return al<=.01?null:<div key={i} style={{position:'absolute',left:20*U,top:(y+ST-sc)*U,transform:`translateZ(${20*al*U}px)`,opacity:Math.min(1,al*3)}}><Rec x={20} y={y} w={388} h={h} rad={13} style={{boxShadow:`0 ${12*U}px ${30*U}px rgba(0,0,0,.5)`}}><Pag/><div style={{...caja(BX-.5,BA[i+1][0],412-BX,BA[i+1][1]+1),background:'#fff',opacity:.78}}/></Rec><Haz w={388} h={h} rad={13} t={r(f,a+4,a+48,Easing.linear)} op={pulso(f,a+2,a+8,a+38,a+48)}/></div>})}</Mundo>};

// Una misma ciudad, dos realidades
const Mitad:React.FC<{f:number;izq?:boolean}>=({f,izq})=>{const q=r(f,1084,1106,SAL),n=izq?'Microcrédito':'Consumo con libranza';return <div style={{position:'absolute',left:izq?0:540,top:0,width:540,height:1350,overflow:'hidden',transform:`translateX(${(izq?-1:1)*540*(1-q)}px)`,background:izq?'linear-gradient(#17262b,#1c3a3d 50%,#0d2224)':'linear-gradient(#2f8f86,#2a9d86 45%,#57b99b)',color:'#fff',textAlign:'center'}}>
 {izq&&Array.from({length:40},(_,i)=>{const p=(random('q'+i)+f*.045*(1+random('w'+i)*.5))%1;return <div key={i} style={{position:'absolute',left:random('z'+i)*600-20-p*90,top:p*1500-80,width:3,height:64,borderRadius:3,background:'#bfe6ff',opacity:.28,transform:'rotate(4deg)'}}/>})}
 <div style={{position:'absolute',left:120,top:470,transform:`scale(${.7+.3*r(f,1094,1114,REB)})`}}><Icono t={izq?4:0} f={f} s={300}/></div>
 <div style={{position:'absolute',left:0,width:540,top:830,opacity:r(f,1100,1116)}}><div style={{font:'700 120px/1 Inter Display',letterSpacing:'-.04em'}}>{izq?'9,8 %':'1,2 %'}</div><div style={{font:'600 42px/1.5 Inter Display'}}>{n}</div></div></div>};

// Las cinco más grandes de la ciudad
const S3=1862,FY=(i:number)=>2207+i*24.9;
const KT:K[]=[[1186,213,300,1.8,10,20,-2,860],[1224,213,396,2.44,3,6,-1,860],[1316,213,404,2.54,0,-2,0,860]];
const KT2:K[]=[[1414,213,340,1.9,8,-16,2,860],[1444,213,398,2.46,2,-4,0,860],[1536,220,404,2.6,0,2,0,860]];
const Tabla:React.FC<{f:number}>=({f})=>{const b=f>1400,sc=b?S3:1500+(S3-1500)*r(f,1200,1236),o=b?r(f,1456,1470):0,al=b?r(f,1456,1474,REB):0;return <Mundo k={cam(f,b?KT2:KT)} style={b?entra(f,1414,1540):entra(f,1186,1322)}>
 <Telefono><div style={{position:'absolute',left:0,top:(ST-sc)*U}}><Pag/>{!b&&[0,1,2,3,4].map(i=>{const q=r(f,1244+i*10,1258+i*10);return <div key={i} style={{...caja(24,FY(i)+.6,380,24.4),background:'#fff',opacity:1-q}}/>})}
  {!b&&[0,1,2,3,4].map(i=><div key={i} style={{...caja(22,FY(i),384,24.6),borderRadius:6*U,background:C.mora,opacity:.16*pulso(f,1246+i*10,1254+i*10,1260+i*10,1276+i*10)}}/>)}</div>
  <div style={{...caja(0,0,W,H),background:C.noche,opacity:.5*o}}/></Telefono>
 {o>0&&[[44,92],[297,52]].map(([x,w],i)=><div key={i} style={{position:'absolute',left:x*U,top:(2162+ST-sc)*U,transform:`translateZ(${18*al*U}px)`,opacity:Math.min(1,o*3)}}><Rec x={x} y={2162} w={w} h={170} rad={12} style={{boxShadow:`0 ${12*U}px ${30*U}px rgba(0,0,0,.5)`}}><Pag/></Rec>{i==1&&<Haz w={w} h={170} rad={12} t={r(f,1462,1508,Easing.linear)} op={pulso(f,1460,1466,1498,1508)}/>}</div>)}</Mundo>};
// Parte de la cartera de la ciudad que suma cada una (toda la cartera = 100 %)
const CINCO:[string,number,string][]=[['COOPETRABAN',15.1,'#1C4F40'],['COOGRANADA',11.4,'#1F6F5F'],['COBELEN',10.9,'#2A9D86'],['CREARCOOP',10.1,'#4FB89F'],['AYC COLANTA',9.2,'#86D3BF']];
const Mitades:React.FC<{f:number}>=({f})=>{const X=100,A=300,B=1180,h=B-430,m=r(f,1384,1400,SAL);let y=B;return <div style={{position:'absolute',inset:0,...entra(f,1308,1424),transformOrigin:'540px 900px',transform:`scale(${1+.035*r(f,1308,1424,Easing.linear)})`}}>
 <div style={{position:'absolute',left:X,top:430,width:A,height:h,borderRadius:30,background:'#dfe7e4',boxShadow:'inset 0 0 0 4px #c9d5d0'}}/>
 <div style={{position:'absolute',left:X,top:430,width:A,height:h,borderRadius:30,overflow:'hidden'}}>{CINCO.map(([n,v,c],i)=>{const q=r(f,1324+i*11,1340+i*11,SAL),k=v/100*h;y-=k;return <div key={n} style={{position:'absolute',left:0,top:y-430+k*(1-q),width:A,height:k*q-3,background:c}}/>})}</div>
 {(()=>{let z=B;return CINCO.map(([n,v,c],i)=>{const k=v/100*h;z-=k;const q=r(f,1328+i*11,1346+i*11,SAL);return <div key={n} style={{position:'absolute',left:X+A+44,top:z+k/2-30,font:'700 46px/60px Inter Display',letterSpacing:'-.02em',color:C.tinta,opacity:q,transform:`translateX(${-30*(1-q)}px)`,whiteSpace:'nowrap'}}><span style={{display:'inline-block',width:26,height:26,borderRadius:8,background:c,marginRight:20}}/>{n}</div>})})()}
 <div style={{position:'absolute',left:X-40,top:430+h/2-3,width:(A+80)*m,height:6,borderRadius:3,background:'#C9772B'}}/><div style={{position:'absolute',left:X+A+450,top:430+h/2-40,font:'700 50px/80px Inter Display',color:'#C9772B',opacity:m}}>La mitad</div>
 <div style={{position:'absolute',left:X-60,top:B+16,width:A+120,textAlign:'center',font:'600 34px Inter Display',color:'#5E6E69'}}>Cartera de Medellín</div></div>};

export const Ciudad:React.FC=()=>{const f=useCurrentFrame(),k=r(f,60,76),s=r(f,238,252),sp=r(f,1184,1198),nf=r(f,1526,1540);
 return <AbsoluteFill style={{background:'radial-gradient(120% 80% at 50% 65%,#fff 0,#f4f6f5 55%,#dfe6e3 100%)',overflow:'hidden'}}>
  {f>=244&&f<374&&<Menu f={lin(f,[244,372],[234,364])} fy={324}/>}
  {f>=364&&f<436&&<Pais f={f}/>}
  {f>=424&&f<594&&<Filtro f={f}/>}
  {f>=582&&f<694&&<Cifra f={f}/>}
  {f>=780&&f<1102&&<Lineas f={f}/>}
  {f>=1186&&f<1324&&<Tabla f={f}/>}
  {f>=1414&&f<1542&&<Tabla f={f}/>}
  <Velo c="#f5f7f6" o={Math.max(pulso(f,250,262,1104,1108),f>1186?1-r(f,1540,1541):0)}/>
  {f>=682&&f<792&&<Termos f={f}/>}
  {f>=1308&&f<1426&&<Mitades f={f}/>}
  {f>=62&&f<254&&<AbsoluteFill style={{opacity:1-s,filter:s>0?`blur(${14*s}px)`:undefined}}><Clima f={f-62} t1={['Miremos Medellín: hoy,','el clima de la cartera.']}/></AbsoluteFill>}
  {f<78&&<AbsoluteFill style={{opacity:1-k}}><Noche/></AbsoluteFill>}
  {f>=1084&&f<1200&&<AbsoluteFill style={{opacity:1-sp,filter:sp>0?`blur(${14*sp}px)`:undefined}}><Mitad f={f} izq/><Mitad f={f}/></AbsoluteFill>}
  {f>=1526&&<AbsoluteFill style={{opacity:nf*(1-r(f,1708,1722))}}><Noche/></AbsoluteFill>}
  <Frase f={f} a={-40} b={74} t={['¿Y cómo están','las cooperativas','de tu ciudad?']} y={675} s={112} c="#fff" paso={4} res="ciudad?"/>
  <Titulo f={f} a={256} b={370} t={['¿Quieres ver','los datos?']} c={C.tinta}/>
  <Titulo f={f} a={374} b={582} t={['Elige tu','ciudad.']} c={C.tinta}/>
  <Titulo f={f} a={586} b={684} t={['En Medellín, la mora','es de 5,3 %.']} c={C.tinta}/>
  <Titulo f={f} a={688} b={782} t={['Es un poco menor','que la del país.']} c={C.tinta}/>
  <Titulo f={f} a={786} b={890} t={['Pero no todos los','créditos están igual.']} c={C.tinta}/>
  <Titulo f={f} a={894} b={986} t={['En microcrédito','sube a 9,8 %.']} c={C.tinta}/>
  <Titulo f={f} a={990} b={1088} t={['En consumo con libranza','es apenas 1,2 %.']} c={C.tinta} s={84}/>
  <Titulo f={f} a={1096} b={1190} t={['Una misma ciudad,','dos realidades.']} c="#fff"/>
  <Pie f={f} a={600} b={678} t="Medellín, septiembre de 2026"/><Pie f={f} a={906} b={1084} t="Medellín, septiembre de 2026"/>
  <Titulo f={f} a={1200} b={1318} t={['¿Y cuáles son las más','grandes de Medellín?']} c={C.tinta}/>
  <Titulo f={f} a={1322} b={1426} t={['Estas cinco reúnen más de','la mitad de la cartera.']} c={C.tinta} s={80}/>
  <Titulo f={f} a={1430} b={1530} t={['Y su mora es distinta:','va de 2,2 % a 9 %.']} c={C.tinta}/>
  <Pie f={f} a={1232} b={1314} t="Medellín, septiembre de 2026"/><Pie f={f} a={1450} b={1526} t="Medellín, septiembre de 2026"/>
  <Frase f={f} a={1536} b={1612} t={['Eso es conocer','tu territorio.']} y={675} s={122} c="#fff" paso={4} res="territorio"/>
  <Frase f={f} a={1610} b={1708} t={['¿Y por qué es','importante poder','comparar?']} y={675} s={112} c="#fff" paso={4} res="comparar?"/>
  <Cierre f={f} a={1704}/>
  <Audio src={staticFile('rec/sonido_ciudad.wav')}/>
 </AbsoluteFill>};
