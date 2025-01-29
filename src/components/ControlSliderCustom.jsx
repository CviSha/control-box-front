import {React, useState} from "react";

function ControlSlider(props) {
    const [sVal, setSVal] = useState(0)
    const sliderHandle = (event) => {
        setSVal(event.target.value)
        props.sendMsgHandle({
            'osc-address': props.plan['osc-address'],
            'value': event.target.value,
            'name': event.target.name,
        })

    }
    return (<div
      role='controlSliderBody'
      className="controlSliderBody"
      key = {`controlSliderBody_${props.adr[0]}_${props.adr[1]}`}
    >
      <div
        className = 'sliderTop'
      >
        <div
          role = 'sliderLabel'
          className = 'sliderLabel'
        >{props.plan['label']}</div>
        <div
          role = 'sliderValue'
          className = 'sliderValue'
          key = {`controlSliderValue_${props.adr[0]}_${props.adr[1]}`}
        >{sVal}</div>
      </div>
      <input
        value = {sVal}
        type = 'range'
        role = 'slider'
        className='controlSlider'
        min = {0}
        max = {1}
        step = {0.01}
        key = {`controlSlider_${props.adr[0]}_${props.adr[1]}`}
        name = {`controlSlider_${props.adr[0]}_${props.adr[1]}`}
        oscaddress={props.plan['osc-address']}
        onChange={(ev)=>{
            sliderHandle(ev)
        }}
      ></input>
      
    </div>)
}
export default ControlSlider;
