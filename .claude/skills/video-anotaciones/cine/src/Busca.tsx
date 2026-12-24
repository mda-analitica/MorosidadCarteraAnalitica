// Video 4: busca tu cooperativa. Ejemplo real: CODEMA. 1404 cuadros (46,8 s).
import React from 'react';
import {AbsoluteFill,Audio,Easing,Img,interpolate,staticFile,useCurrentFrame} from 'remotion';
import {U,W,H,ST,C,cl,SAL,REB,r,pulso,cam,Mundo,caja,Telefono,Haz,Titulo,Pie,K} from './Recorrido';
import {Frase,Menu,Rec,Toque} from './Consejo';
import {Iceberg,Velo} from './Intros';
import {Cierre} from './Linea';
export const DURB=1404;
const lin=(f:number,a:number[],b:number[])=>interpolate(f,a,b,cl),e=W/450,img=(n:string)=>staticFile(`rec/${n}.png`);

// Buscador: cada estado es una captura real
const TI=[346,357,368,379,390,401,418,442],TSEL=438,TVER=478;
const KS:K[]=[[304,213,330,1.8,10,22,-2,860],[344,213,330,2.44,4,8,-1,860],[410,213,336,2.52,2,-3,0,860],[440,213,350,2.5,0,0,0,860],[466,213,600,2.5,2,-3,0,860],[500,213,640,3.1,0,0,0,860]];
const Buscador:React.FC<{f:number}>=({f})=>{const n=TI.filter(t=>f>=t).length;return <Mundo k={cam(f,KS)} style={{opacity:r(f,304,320)*(1-r(f,490,504)),filter:f>486?`blur(${18*r(f,486,504)}px)`:f<322?`blur(${14*(1-r(f,304,322))}px)`:undefined}}>
 <Telefono><div style={{...caja(0,24,W,798*e)}}>{[0,1,2,3,4,5,6,7,8].map(i=><Img key={i} src={img('xb'+i)} style={{...caja(0,0,W,798*e),opacity:i<=n?(i==n&&n>6?r(f,TI[n-1],TI[n-1]+6):1):0}}/>)}</div></Telefono>
 <Toque f={f} a={TSEL} x={110*e} y={24+309*e}/><Toque f={f} a={TVER} x={300*e} y={24+749*e}/></Mundo>};
const KF:K[]=[[1070,213,330,2.3,6,12,-1,860],[1112,213,336,2.5,2,4,0,860],[1190,213,336,2.6,0,-2,0,860]];
const Vacio:React.FC<{f:number}>=({f})=>{const o=pulso(f,1092,1104,1168,1178);return <Mundo k={cam(f,KF)} style={{opacity:r(f,1070,1084),transform:`translateY(${1500*r(f,1172,1188,Easing.in(Easing.cubic))}px)`}}>
 <Telefono><Img src={img('xb0')} style={caja(0,24,W,798*e)}/><div style={{...caja(0,0,W,H),background:C.noche,opacity:.42*o}}/></Telefono>
 <div style={{position:'absolute',left:15*e*U,top:(24+191*e)*U,transform:`translateZ(${18*r(f,1092,1108,REB)*U}px)`,opacity:o>0?1:0}}><Rec x={15*e} y={24+191*e} w={420*e} h={54*e} rad={16} style={{boxShadow:`0 ${14*U}px ${34*U}px rgba(7,17,15,${.45*o})`}}><Img src={img('xb0')} style={caja(0,24,W,798*e)}/>
  <div style={{...caja(100*e,24+(208)*e,2,22*e),background:C.mora,opacity:Math.floor((f-1092)/13)%2?0:1}}/></Rec><Haz w={420*e} h={54*e} rad={16} t={r(f,1096,1160,Easing.linear)} op={pulso(f,1094,1100,1152,1162)}/></div></Mundo>};

// Informe de la cooperativa
const Pagina:React.FC<{p:string}>=({p})=><><Img src={img(`xe${p}t`)} style={{...caja(0,0,W,700),height:700*U+1}}/><Img src={img('xeb')} style={{...caja(0,700,W,520),height:520*U+1}}/><Img src={img('xec')} style={caja(0,1220,W,400)}/></>;
const PT=[[74.1,516.2],[101.9,533.7],[129.3,595.8],[157.3,571.2],[185.3,519.2],[210.8,526.4],[239,451.1],[266,436.4],[294.2,499.3],[321.6,554.8],[349.3,528.4],[377.7,534.4]];
const TD=556,TO=588,LA=604,LB=674,S1=112,S2=705;
const KE:K[]=[[498,213,300,1.6,10,22,-2,860],[540,213,392,2.44,3,6,-1,860],[600,213,400,2.5,1,-2,0,860],[716,213,404,2.56,0,2,0,860],[772,213,402,2.46,2,-4,0,860],[850,213,402,2.5,0,0,0,860],[950,213,402,2.58,0,2,0,860]];
const BA=[[1019,37,155,7.5],[1064.5,36,155,199.8],[1109,37,155,1]];
const Informe:React.FC<{f:number}>=({f})=>{const sc=S1*r(f,512,548)+(S2-S1)*r(f,722,776),ab=r(f,TD+3,TD+8),ce=r(f,TO+3,TO+9);
 const q=lin(f,[LA,LB],[0,11]),i=Math.min(10,Math.floor(q)),d=q-i,x=PT[i][0]+(PT[i+1][0]-PT[i][0])*d,y=PT[i][1]+(PT[i+1][1]-PT[i][1])*d,vivo=pulso(f,LA-4,LA,LB+16,LB+30),pl=r(f,LB,LB+14,REB);
 const foco=pulso(f,852,866,934,946),al=r(f,852,868,REB)*(1-r(f,934,946));
 return <Mundo k={cam(f,KE)} style={{opacity:r(f,498,512),filter:f<514?`blur(${14*(1-r(f,498,514))}px)`:undefined,transform:`translateX(${-1500*r(f,942,958,Easing.in(Easing.cubic))}px)`}}>
 <Telefono><div style={{position:'absolute',left:0,top:(ST-sc)*U}}><Pagina p="0"/>
  {ab>0&&ce<1&&<Img src={img('xe1t')} style={{...caja(0,0,W,700),opacity:ab}}/>}
  {ce>0&&<div style={{opacity:ce}}><Img src={img('xe3t')} style={caja(0,0,W,700)}/>
   <div style={{...caja(58,418,x+(q>=11?7:0)-58,196),overflow:'hidden'}}><Img src={img('xe2t')} style={caja(-58,-418,W,700)}/></div>
   <div style={{position:'absolute',left:(x-11)*U,top:(y-11)*U,width:22*U,height:22*U,borderRadius:'50%',background:C.verde,opacity:.22*vivo}}/><div style={{position:'absolute',left:(x-5)*U,top:(y-5)*U,width:10*U,height:10*U,borderRadius:'50%',background:C.verde,opacity:vivo}}/>
   <div style={{position:'absolute',left:404*U,top:580*U,transform:`translate(-100%,-50%) scale(${pl})`,transformOrigin:'80% 0',background:C.verde,color:'#fff',font:`700 ${19*U}px/${30*U}px Inter Display`,padding:`0 ${11*U}px`,borderRadius:15*U,whiteSpace:'nowrap'}}>1,42 %</div></div>}
  {f<860&&BA.map(([by,h,bx,w],k)=>{const g=r(f,796+k*8,828+k*8,SAL),o=r(f,816+k*8,828+k*8);return <React.Fragment key={k}><div style={{...caja(bx+w*g,by,w*(1-g)+.6,h),background:'#fff'}}/><div style={{...caja(bx+w+.6,by,410-bx-w,h),background:'#fff',opacity:1-o}}/></React.Fragment>})}</div>
  <div style={{...caja(0,0,W,H),background:C.noche,opacity:.5*foco}}/></Telefono>
  {al>.01&&<div style={{position:'absolute',left:22*U,top:(1059+ST-sc)*U,transform:`translateZ(${18*al*U}px)`,opacity:Math.min(1,al*3)}}><Rec x={22} y={1059} w={386} h={47} rad={13} style={{boxShadow:`0 ${12*U}px ${30*U}px rgba(0,0,0,.5)`}}><Pagina p="0"/></Rec><Haz w={386} h={47} rad={13} t={r(f,856,900,Easing.linear)} op={pulso(f,854,860,890,900)}/></div>}
  <Toque f={f} a={TD} x={213} y={327+ST-S1}/><Toque f={f} a={TO} x={130} y={465+ST-S1}/></Mundo>};

export const Busca:React.FC=()=>{const f=useCurrentFrame(),s0=r(f,172,186),s2=r(f,1064,1078),noche=pulso(f,1168,1182,1268,1282);
 return <AbsoluteFill style={{background:'radial-gradient(120% 80% at 50% 65%,#fff 0,#f4f6f5 55%,#dfe6e3 100%)',overflow:'hidden'}}>
  <AbsoluteFill style={{background:'radial-gradient(90% 65% at 50% 60%,#1d4238 0,#0b1a17 58%,#050c0a 100%)',opacity:noche}}/>
  {f>=178&&f<312&&<Menu f={lin(f,[178,310],[234,364])} fy={522}/>}
  {f>=304&&f<506&&<Buscador f={f}/>}
  {f>=942&&f<1080&&<AbsoluteFill style={{opacity:r(f,942,952)*(1-s2)}}><Iceberg f={f} fijo={lin(f,[942,1078],[.35,.43])}/></AbsoluteFill>}
  {f>=498&&f<960&&<Informe f={f}/>}
  {f>=1070&&f<1190&&<Vacio f={f}/>}
  {f<188&&<AbsoluteFill style={{opacity:1-s0,filter:s0>0?`blur(${14*s0}px)`:undefined}}><Iceberg f={f} cif={false}/></AbsoluteFill>}
  <Velo c="#f5f7f6" o={Math.max(pulso(f,186,198,1184,1190),0)}/>
  <Titulo f={f} a={188} b={308} t={['¿Quieres ver la de','tu cooperativa?']} c={C.tinta}/>
  <Titulo f={f} a={312} b={498} t={['Escribe su nombre','y ábrela.']} c={C.tinta}/>
  <Titulo f={f} a={502} b={594} t={['Veamos un','ejemplo real.']} c={C.tinta}/>
  <Titulo f={f} a={598} b={720} t={['Su mora es baja:','1,4 %.']} c={C.tinta}/>
  <Titulo f={f} a={724} b={820} t={['¿Y será igual en','todos sus créditos?']} c={C.tinta}/>
  <Titulo f={f} a={824} b={944} t={['No. En consumo sin','libranza llega a 19 %.']} c={C.tinta}/>
  <Titulo f={f} a={950} b={1070} t={['El promedio no te','lo cuenta todo.']} c={C.tinta}/>
  <Titulo f={f} a={1076} b={1178} t={['Ahora busca','la tuya.']} c={C.tinta}/>
  <Pie f={f} a={836} b={942} t="CODEMA, septiembre de 2026"/>
  <Frase f={f} a={1178} b={1270} t={['Y si no te pagan,','¿estás preparado?']} y={675} s={118} c="#fff" paso={4} res="preparado?"/>
  <Cierre f={f} a={1266}/>
  <Audio src={staticFile('rec/sonido_busca.wav')}/>
 </AbsoluteFill>};
