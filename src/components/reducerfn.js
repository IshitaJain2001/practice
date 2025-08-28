// useState(0)


const reducerfn= (action, state)=>{
 switch(action.type){
 case "increment" :  return {
    ...state, //clone 
    count : state.count+1

 }
 case "decrement" : return {
    ...state,
    count: state.count-1
 }
    case "reset": return {
        ...state,
        count : 0
    }
     default:  return state;  
 }
 }

 // counter -> increment , decrement , reset 

//  {
//     count:0
//  }



export default reducerfn;