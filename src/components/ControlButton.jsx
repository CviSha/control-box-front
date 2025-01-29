//import { click } from "@testing-library/user-event/dist/types/convenience";
import {React, useState} from "react";

function ControlButton(props) {
    const [value, setValue] = useState(0);
    const clickHandle = (event) => {
        if(value){
            setValue(0)
            event.target.classList.toggle('pressed')
        } else {
            setValue(1)
            event.target.classList.toggle('pressed')
        };
        props.sendMsgHandle({
            'osc-address': props.plan['osc-address'],
            'value': value,
            'name': event.target.name,
            
            
        })
    }

    return(
        <div
          role = 'controlButtonBody'
          className="controlButtonBody"
          
        >
            <div
              role = 'buttonLabel'
              className = 'buttonLabel'
              
            >{props.plan['label']}</div>
            <button
              role="button"
              className="controlButton"
              name={`controlButton_${props.adr[0]}_${props.adr[1]}`}
              oscaddress={props.plan['osc-address']}
              onClick={clickHandle}
              value = {value}
              

            ></button>
        </div>
    )
}
export default ControlButton;