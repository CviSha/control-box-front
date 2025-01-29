import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import '@testing-library/jest-dom';
import userEvent from "@testing-library/user-event";

import ControlButton from './ControlButton.jsx'
const test_box = {};
function testSendMsgHandle (controlData) {
    test_box['send'] = controlData


}
describe('ControlButton', () => {
    const testPlan = {
        'type':'button',
        'osc-address': 'testing/osc/button',
        'label': 'test_button',
    }
    render(<ControlButton plan={testPlan} adr={[0,0]} sendMsgHandle = {testSendMsgHandle}/>);
    const buttonBody = screen.getByRole('controlButtonBody', {hidden:true});
    it('return controlButton element',()=>{
        expect(buttonBody).toHaveClass('controlButtonBody');
    });
    it('have child with button role',()=>{
        
        const button = buttonBody.getElementsByClassName('controlButton')[0]
        expect(button).toHaveClass('controlButton')
        expect(button).toHaveAttribute('role','button')

    });
    it('have child with buttonLabel role',()=>{
        const buttonLabel = buttonBody.getElementsByClassName('buttonLabel')[0]
        expect(buttonLabel).toHaveClass('buttonLabel')
        expect(buttonLabel).toHaveAttribute('role','buttonLabel')

    });
    
    it('fire props.sendMsgHandle on click',() => {
        const button = buttonBody.getElementsByClassName('controlButton')[0]
        fireEvent.click(button);
        expect(test_box['send']['osc-address']).toBe(testPlan['osc-address']);
    })
    
    
})