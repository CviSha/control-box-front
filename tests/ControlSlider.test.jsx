import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import '@testing-library/jest-dom';
import userEvent from "@testing-library/user-event";

import ControlSlider from './ControlSlider.jsx'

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
        const user = userEvent.setup();
        const slider = sliderBody.getElementsByClassName('controlSlider')[0]
        const sliderValue = sliderBody.getElementsByClassName('sliderValue')[0]
        fireEvent.input(slider,{target:{value:'63'}})
        
        expect(sliderValue.innerHTML).toBe('63')
        expect(slider).toHaveValue('63')

    }); 
})