
import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BlankControlBlock, ControlPanel, NewBlock, ControlSlider, ControlButton } from "../src/components/ControlPanelBuilder.jsx";
import { Plan } from "../src/components/Plan.jsx"
import '@testing-library/jest-dom';

const blankBlockPlan = {
    'type':'blank',
    'body':[1]
}
describe("Control Panel blank block", () => {
    it("return div with className 'block blank'", () => {
        //const cp = document.createElement('div')
        render(<BlankControlBlock  />);
        const blankBlock = screen.getByRole('controlPanelBlock');
        expect(blankBlock).toHaveClass('block');
        expect(blankBlock).toHaveClass('blank');
    });
})

describe("Control Panel ", () =>{
    it("return component with 'controlPanel' className",()=> {
        render(<ControlPanel />);
        const cp = screen.getByRole('controlPanel');
        expect(cp).toHaveClass('controlPanel');

    })
    it("sends post requests to local host on change of controlSliders",()=>{

    })
})

describe("NewBlock function", () => {
    it("return blank block for plan with type 'blank'", () => {
        const testPlan = {type: 'blank',body: 1,}
        render(<NewBlock plan = {testPlan} blockIndex = {1} />);
        const blankBlock = screen.getByRole('controlPanelBlock',{
            hidden: true,
        });
        expect(blankBlock).toHaveClass('block');
        expect(blankBlock).toHaveClass('blank');
    });
    it("return header block for plan with type 'header'", () => {
        const testPlan = {type: 'header',body: 'TESTtestTEST',}
        render(<NewBlock plan = {testPlan}  />);
        const blankBlock = screen.getByRole('controlPanelBlock',{hidden:true});
        expect(blankBlock).toHaveClass('block');
        expect(blankBlock).toHaveClass('header');
    });
    it("return sliders block for plan with type 'sliders'", () => {
        const testPlan = {type: 'sliders',body:[],}
        render(<NewBlock plan = {testPlan}  />);
        const blankBlock = screen.getByRole('controlPanelBlock',{hidden:true});
        expect(blankBlock).toHaveClass('block');
        expect(blankBlock).toHaveClass('sliders');
    });
    it("return buttons block for plan with type 'buttons'", () => {
        const testPlan = {type: 'buttons',body: [],}
        render(<NewBlock plan = {testPlan}  />);
        const blankBlock = screen.getByRole('controlPanelBlock',{hidden:true});
        expect(blankBlock).toHaveClass('block');
        expect(blankBlock).toHaveClass('buttons');
    });
})
/*
describe('ControlSlider', () => {
    const testPlan = {
        'type':'slider',
        'align':'horizontal',
        'osc-address':'aaa',
        'val_type':'int',
        'min': '0',
        'max': '100',
        'name':'test_slider_1',
    }

    render(<ControlSlider plan={testPlan} adr={[0,0]} />);
    const sliderBody = screen.getByRole('controlSliderBody', {hidden:true});
    it('return controlSlider element',()=>{
        expect(sliderBody).toHaveClass('controlSliderBody');
    });
    it('have child with slider role',()=>{
        
        const slider = sliderBody.getElementsByClassName('controlSlider')[0]
        expect(slider).toHaveClass('controlSlider')
        expect(slider).toHaveAttribute('role','slider')

    });
    it('have child with sliderValue role',()=>{
        const sliderValue = sliderBody.getElementsByClassName('sliderValue')[0]
        expect(sliderValue).toHaveClass('sliderValue')
        expect(sliderValue).toHaveAttribute('role','sliderValue')

    });
    it('updates sliderValue onchange of slider',()=>{

    });
    
    
})

  */