
const blankPlan = {
    'name':'NewControlPanel',
    'line':'FFA', 
    'address':'127.0.0.1',
    'port':'9999', 
    'blocks':[
        {
            'type':'header',
            'body':'very empty here'
        }
    ]
}
const testPlan = {
    "name":"testPlan",
    "address":"192.168.1.102",
    "port":"10000",
    "blocks":[
        {
            "type":"header",
            "body": "THis is a test App",

        },{
            "type":"sliders",  
            "align":"horizontal",
            "body":[
                {
                    "type":"slider",
                    "align":"horizontal",
                    "osc-address":"/aaa",
                    "val_type":"int",
                    "min": "0",
                    "max": "100",
                    "name":"test_slider_1",
                    "label":"slider a",
                },{
                    "type":"slider",
                    "align":"horizontal",
                    "osc-address":"/bbb",
                    "val_type":"int",
                    "min": "0",
                    "max": "100",
                    "name":"test_slider_2",
                    "label":"slider b",
                },{
                    "type":"slider",
                    "align":"horizontal",
                    "osc-address":"/ccc",
                    "val_type":"int",
                    "min": "0",
                    "max": "100",
                    "name":"test_slider_3",
                    "label":"slider c",
                },
            ],
        },{
            "type":"blank",
            "body":1,
        },{
            "type":"buttons",
            "align":"horizontal",
            "body": [
                {
                    "type":"button",
                    "osc-address": "/bttn1",
                    "name": "button1",
                    "label":"button 1",
                },{
                    "type":"button",
                    "osc-address": "/bttn2",
                    "name": "button2",
                    "label":"button 2",
                }
            ]
        },{
            "type":"pad",
            "body": {
                "pad-type":"regular",
                "osc-address":[
                    "/pad/x",
                    "/pad/y"
                ]

            }
        }
    ],}


class Plan {
    static blankPlan = {
        'name':'NewControlPanel',
        'line':'FFA', 
        'address':'127.0.0.1',
        'port':'7000', 
        'blocks':[
            {
                'type':'blank',
                'body':1,
            },{
                'type':'header',
                'body':'nothing here',
            },
        ],
     }

    static newBlock(type) {
        return {
            "type":type,
            "body":[],
        }
    }
    constructor(plan) {
        this.plan = undefined;
        if (plan) {
            this.plan = JSON.parse(plan);
        } else {
            this.plan = Object.fromEntries(new Map(Object.entries(testPlan)))
            //this.plan = Object.fromEntries(new Map(Object.entries(Plan.blankPlan)))
            //this.plan.blocks = [];
        }

    }
    updateProp(prop, upd) {
        this.plan[prop] = upd;
    }
    addBlock(type) {
        this.plan.blocks.push(Plan.newBlock(type))
        
        const newPlan = Object.fromEntries(new Map(Object.entries(this.plan)))
        this.plan = newPlan;
    }
    deleteBlock(blockIndex) {
        if(this.plan.blocks.length > blockIndex) {
            //console.log('before:', this.plan.blocks)
            this.plan.blocks.splice(blockIndex,1)
            //console.log('after:', this.plan.blocks)
            this.plan = Object.fromEntries(new Map(Object.entries(this.plan)))
            //console.log('afterafter:',this.plan.blocks)
        }

    }
    
}

export { Plan , testPlan };