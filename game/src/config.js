export const CONFIG={seed:74291,waterLevel:0,gravity:9.8,maxSpeed:92,stallSpeed:20,ringCount:5,worldRadius:1050,wind:{x:2.1,z:-1.4},start:{x:0,y:42,z:170},carrier:{x:110,y:9,z:-630},raft:{x:-92,y:2,z:-500}};
export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const smooth=(a,b,t)=>a+(b-a)*(1-Math.exp(-t));
