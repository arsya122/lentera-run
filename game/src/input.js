export class FlightInput{
 constructor(){this.keys=new Set();this.pressed=new Set();this.drag=false;this.last={x:0,y:0};this.look={x:0,y:0};window.addEventListener('keydown',e=>{const k=e.key.toLowerCase();if([' ','arrowup','arrowdown','arrowleft','arrowright'].includes(k))e.preventDefault();if(!this.keys.has(k))this.pressed.add(k);this.keys.add(k)});window.addEventListener('keyup',e=>{const k=e.key.toLowerCase();this.keys.delete(k)});window.addEventListener('blur',()=>{this.keys.clear();this.pressed.clear()});window.addEventListener('pointerdown',e=>{this.drag=true;this.last={x:e.clientX,y:e.clientY}});window.addEventListener('pointerup',()=>this.drag=false);window.addEventListener('pointermove',e=>{if(this.drag){this.look.x+=(e.clientX-this.last.x)*.003;this.look.y+=(e.clientY-this.last.y)*.002;this.last={x:e.clientX,y:e.clientY}}})}
 down(k){return this.keys.has(k)}
 consume(k){if(!this.pressed.has(k))return false;this.pressed.delete(k);return true}
 axes(){return {pitch:(this.down('arrowup')?1:0)-(this.down('arrowdown')?1:0),roll:(this.down('arrowright')||this.down('d')?1:0)-(this.down('arrowleft')||this.down('a')?1:0),throttle:(this.down('w')?1:0)-(this.down('s')?1:0)}}
}
