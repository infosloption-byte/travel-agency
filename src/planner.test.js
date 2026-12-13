import test from "node:test";import assert from "node:assert/strict";import {createPlan} from "./planner.js";import {inventory} from "./data.js";
test("builds requested number of days and sums estimates",()=>{let p=createPlan({days:7,travelers:2,catalog:inventory});assert.equal(p.days.length,7);assert.equal(p.total,p.days.reduce((s,d)=>s+d.cost,0));});
test("handles empty catalog",()=>assert.equal(createPlan({catalog:[]}).days.length,0));
test("selects capacity appropriate vehicle",()=>assert.ok(createPlan({travelers:8,catalog:inventory}).days.every(d=>d.vehicle==="Private van")));
test("bounds duration",()=>assert.equal(createPlan({days:99,catalog:inventory}).days.length,21));