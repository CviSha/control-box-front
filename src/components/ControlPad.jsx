import {React, useState, useEffect} from "react";

function ControlPad(props){
    const [value, setValue] = useState([0,0]);
    var isPushedDown = false ;
    let rect = undefined;
    
    const oneOrLess = (f) => {
        if(f > 1){
            return (1)
        } else if (f < -1) {
            return (-1)
        } else {
            return (f.toFixed(4))
        }
    }
    
    const dragHandle = (event) => {
        if (!rect) {
            updateRects(event.target.getBoundingClientRect())
        }
        
        if(rect) {
            const x = oneOrLess((event.targetTouches.item(0).pageX - rect.center[0])/rect.halfW);
            const y = oneOrLess((rect.center[1] - event.targetTouches.item(0).pageY)/rect.halfH);
            //console.log(`x:${x},y:${y}`);
            setValue([x,y]);
            props.sendMsgHandle({
                'osc-address': props.plan['osc-address'][0],
                'value': value[0],
                'name': `${event.target.name}_X`,   
            })
            props.sendMsgHandle({
                'osc-address': props.plan['osc-address'][1],
                'value': value[1],
                'name': `${event.target.name}_Y`,   
            })
        } else {console.log('shit')}
        
    }
    const updateRects =(n) => {
        //geting coordinates of center of pad 
        rect = {};
        rect.center = [n.x + n.width/2,n.y + n.height/2];
        rect.halfW = n.width/2;
        rect.halfH = n.height/2;
    }
    
    return(
        <div
          role ='controlPadBody'
          className = 'controlPadBody'
        >
            <span
              role = 'controlPadLabel'
              className = 'controlPadLabel'
            >{`val:${value}`}</span>
            <div 
              role = 'controlPad'
              className = 'controlPad'
              name = {`controlPad_${props.adr}`}
              oscaddress={props.plan['osc-address']}
              onTouchMove={e =>{dragHandle(e)}}
              onTouchStart={e => {updateRects(e.target.getBoundingClientRect())}}
              
            ></div>
        </div>

    )
}
export default ControlPad;