import React from 'react';import {Composition} from 'remotion';import {Recorrido} from './Recorrido';import {Consejo} from './Consejo';
export const Root:React.FC=()=><><Composition id="Recorrido" component={Recorrido} durationInFrames={1044} fps={30} width={1080} height={1350}/><Composition id="Consejo" component={Consejo} durationInFrames={1236} fps={30} width={1080} height={1350}/></>;
