import React, { useState, useEffect, useCallback } from "react";
import useWebSocket, { ReadyState} from 'react-use-websocket';
import { Plan } from "./Plan.jsx";
import ControlSlider from "./ControlSlider.jsx";
import ControlButton from "./ControlButton.jsx";
import ControlPad from "./ControlPad.jsx";
import { findClosest } from "@testing-library/user-event/dist/types/utils/index.js";
//import { selectOptions } from "@testing-library/user-event/dist/types/utility/selectOptions.js";



function BlankControlBlock(plan, indx) {
    const style = {}
    if (plan['body'] || typeof(plan['body'])=='number') {
        style['height'] = plan['body'];
    }
   
    return (
      <div
      className="blank block"
      role='controlPanelBlock'
      name={`blankBlock${indx}`}
      style = {style}

      >
      </div>)
}
function HeaderControlBlock(plan, indx) {
    var txt = 'Some header'
    if (plan.body || typeof(plan.body)=='string') {
        txt = plan.body;
    }
    return (
      <div
        className="header block"
        role='controlPanelBlock'
        name={`headerBlock${indx}`}
      >{txt}
      </div>)
}
function SlidersControlBlock(plan, indx, sendMsgHandle) {
    const sliders = [];
    if (plan['body'] || typeof(plan['body'])=='object') {
        const sliders = plan['body']
    }
    return (
      <div
        className="sliders block"
        role='controlPanelBlock'
        name={`slidersBlock${indx}`}
      >
        {plan['body'].map((sliderPlan, i)=>{
            return <ControlSlider
              plan = {sliderPlan}
              adr = {[indx, i]}
              sendMsgHandle = {sendMsgHandle}
              key={`controlSlider_${indx}_${i}`}/>

        })}
      </div>)
}
function ButtonsControlBlock(plan, indx, sendMsgHandle) {
    const buttons = [];
    if (plan['body'] || typeof(plan['body'])=='object') {
        const buttons = plan['body']
    }
    return (
      <div
        className="buttons block"
        role='controlPanelBlock'
        name={`buttonsBlock${indx}`}
      >
        {plan['body'].map((buttonPlan, i)=>{
            return <ControlButton
              plan = {buttonPlan}
              adr = {[indx, i]}
              sendMsgHandle={sendMsgHandle}
              key={`controlButton_${indx}_${i}`}/>

        })}
      </div>)
}
function PadControlBlock(plan, indx, sendMsgHandle) {
    return (
      <div
        className = 'pad block'
        role = 'controlPanelBlock'
      >
        <ControlPad
          plan = {plan['body']}
          adr = {indx}
          sendMsgHandle={sendMsgHandle}
          key={`controlPad_${indx}`}/>
      </div>
    )


}
function ControlSlider_local(props) {
    const [sVal, setSVal] = useState(0)
    return (<div
      role='controlSliderBody'
      className="controlSliderBody"
    >
      <div
      role = 'sliderValue'
      className = 'sliderValue'
      >{sVal}</div>
      <input
        type = 'range'
        role = 'slider'
        className='controlSlider'
        onChange={(ev)=>{
            setSVal(ev.target.value)
        }}
      ></input>
      
    </div>)
}


function NewBlock(props) {
    const blocksDict = {
        'blank': BlankControlBlock,
        'header': HeaderControlBlock,
        'sliders':SlidersControlBlock,
        'buttons':ButtonsControlBlock,
        'pad':PadControlBlock,
    }
    const _plan = props.plan
    var blockIndex = props.blockIndex
    const buildFunc = blocksDict[_plan.type]
    return buildFunc(props.plan, blockIndex, props.sendMsgHandle)

}
function ControlPanel(props) {
    var planObj = undefined;
    if (window.currentPlan) {
        planObj = new Plan(window.currentPlan)
    } else {
        console.log('no window plan')
        planObj = new Plan()
    }
    const addressBook = window.addressBook;
    const hostIp = window.hostIp;
    const [plan, setPlan] = useState(planObj.plan)
    const { 
      sendMessage,
      sendJsonMessage,
      lastMessage,
      readyState } = useWebSocket(hostIp , {
        onOpen: ()=>console.log('socket opened'),
        shouldReconnect: (closeEvent) => true,
      })
    
      const connectionStatus = {
        [ReadyState.CONNECTING]: 'connecting',
        [ReadyState.OPEN]: 'open',
        [ReadyState.CLOSING]: 'closing',
        [ReadyState.CLOSED]: 'closed',
        [ReadyState.UNINSTANTIATED]: 'uninstaintiated',
      }[readyState];

 
    const updateControllers = () => {
      console.log('updating controllers');

    }
    const sendMsgHandle = (msg) => {
        console.log(`we got msg - ${msg['osc-address']}, ${msg['value']}`)
        oscMsgSender(msg)
    }
    const oscMsgSender = (msg) => {
        const _url = `${hostIp}/send_osc`;
        console.log(`${msg['name']} is updated to value ${msg['value']}`)
        fetch(_url, {
            method:'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                "ctrlId": msg['name'],
                "osc_address": msg['osc-address'],
                "val": parseFloat(msg['value']),
        })   
        })   
    }
    useEffect(()=> {
      console.log('control panel init')

      
    },[])
    

    return(
        <div
          className="controlPanel"
          role="controlPanel"
          key ='controlPanel'
        >
          <div
            className="backStatus"
            role="backStatus"
          >
            {'Nothing here yet'}
          </div>
          {plan.blocks.map((block, i) => {
            return <NewBlock 
              blockIndex = {i}
              plan = {block}
              sendMsgHandle = {sendMsgHandle}
              key = {`block${i}`}/>
          })
        }</div>
    )
}



export { ControlPanel, BlankControlBlock, NewBlock, ControlSlider, ControlButton };