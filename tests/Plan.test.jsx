import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Plan } from "../src/Plan.jsx"
import '@testing-library/jest-dom';


/*  
it("do something",()=>{
        const plan = new Plan();
        
        expect().toBe('very good name');
    });
*/
const blankPlan = {
    'name':'NewControlPanel',
    'line':'FFA', 
    'address':'127.0.0.1',
    'port':'7000', 
    'blocks':[]
}
//const plan = new Plan();
describe('Plan class',()=>{
    it("creates element with blank plan properties if no plan was provided",()=>{
        let plan = new Plan();
        expect(plan.plan['name']).toBe('NewControlPanel');
        
        
    });
    it("got method updateProp that can edit properties",()=>{
        let plan = new Plan();
        plan.updateProp('name', 'very good name');
        expect(plan.plan['name']).toBe('very good name');
        
    });
    it("got method addBlock that adds block to plan.blocks",()=>{
        let plan = new Plan();
        plan.addBlock('blank');
        expect(plan.plan['blocks'][0]['type']).toBe('blank');
        expect(plan.plan['blocks'].length).toBe(1);
        
    });
    it("got method deleteBlock that removes block from plan.blocks",()=>{
        let plan = new Plan();
        plan.addBlock('blank');
        plan.addBlock('header');
        plan.addBlock('blank');
        plan.deleteBlock(1)
        expect(plan.plan['blocks'][1]['type']).toBe('blank');
        
    });
    it("addBlock update plan.plan to new entity ",()=>{
        let plan = new Plan();
        const old_plan = plan.plan;
        plan.addBlock('blank')
        
        expect(plan.plan == old_plan).not.toBeTruthy();
        
    });
    it("deleteBlock update plan.plan to new entity ",()=>{
        let plan = new Plan();
        
        plan.addBlock('blank');
        plan.addBlock('header');
        const old_plan = plan.plan;
        plan.deleteBlock(1)
        
        expect(plan.plan == old_plan).not.toBeTruthy();
        
    });
    
})