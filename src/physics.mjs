export const defaults = Object.freeze({gravity:900, acceleration:850, maxSpeed:220, jumpSpeed:330, friction:700, jumps:2});
export function createBody(){return {x:40,y:0,vx:0,vy:0,grounded:true,jumps:0};}
export function step(body,input,dt,settings=defaults){
 const b={...body}; dt=Math.max(0,Math.min(dt,0.05));
 const axis=Number(!!input.right)-Number(!!input.left);
 if(axis) b.vx=Math.max(-settings.maxSpeed,Math.min(settings.maxSpeed,b.vx+axis*settings.acceleration*dt));
 else b.vx=Math.sign(b.vx)*Math.max(0,Math.abs(b.vx)-settings.friction*dt);
 if(input.jump && b.jumps<settings.jumps){b.vy=settings.jumpSpeed;b.jumps++;b.grounded=false;}
 b.vy-=settings.gravity*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;
 if(b.y<=0){b.y=0;b.vy=0;b.grounded=true;b.jumps=0;}
 return b;
}
