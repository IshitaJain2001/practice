//  import React, { useRef, useState } from 'react'
 
//  export default function () {
//  const pararef=    useRef()
//  const countRef= useRef(0)
//     const [count , setCount] =   useState(0)

//  function countHndler(){
//   console.log(  "old value "+countRef.current);
//   countRef.current += 1

//   console.log( "new val"+ countRef.current);
//  }
// //  undefined+1 => 
// //  {
// //   current : 0
// //  }
// function chnageBG(){
//     console.log(pararef.current);
//     pararef.current.style.background= "red"
    
// }
//    return (
//      <div>
//         <p ref={pararef} onClick={chnageBG}>hello world </p>
// <button onClick={countHndler }>increment </button>
// {countRef.current}
// <button onClick={()=>setCount(count+1)}>inc</button>
// {count}
//      </div>
//    )
//  }
 
//  //1 dom manipulation 
//  //2 persist mutable val 

   
 
 //useReducer 

       import React, { useReducer } from 'react'
import reducerfn from './reducerfn'
import initialState from './initialState'
      
       export default function Useref() {


   const [ state, dispatch ]=      useReducer(reducerfn, initialState)
         return (
           <div>
            {state.count} 
            {/* //0  */}
            Useref</div>
         )
       }
           