import test from 'node:test';import assert from 'node:assert/strict';import {createBody,step,defaults} from '../src/physics.mjs';
test('acceleration is bounded',()=>{let b=createBody();for(let i=0;i<120;i++)b=step(b,{right:true},1/60);assert.equal(b.vx,defaults.maxSpeed)});
test('double jump and third jump rejection',()=>{let b=step(createBody(),{jump:true},1/60);b=step(b,{jump:true},1/60);assert.equal(b.jumps,2);const v=b.vy;b=step(b,{jump:true},1/60);assert.ok(b.vy<v);assert.equal(b.jumps,2)});
test('landing resets jumps',()=>{let b=step(createBody(),{jump:true},1/60);for(let i=0;i<180;i++)b=step(b,{},1/60);assert.equal(b.y,0);assert.equal(b.jumps,0);assert.ok(b.grounded)});
test('friction stops motion',()=>{let b={...createBody(),vx:100};for(let i=0;i<60;i++)b=step(b,{},1/60);assert.equal(b.vx,0)});
