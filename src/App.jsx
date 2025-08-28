// // //  import React, { useState } from 'react'
 
// // //  export default function App() {

// // //   // const []


// // //   // count+1 

// // //   const [val,setVal]= useState("") // input 
// // //   const [count,setCount]= useState(val.length) // length


// // //    return (
// // //      <div>
// // //       <input type='text' name="" id="" onBlur={(e)=>{
// // //         setVal(()=>e.target.value)
// // //         setCount(()=>val.length)

// // //         console.log(count, val);
        
// // //       }}/>

// // //       {count}
// // //      </div>
// // //    )
// // //  }
 

// // // //useEffect 

// // //  

// // // useEffect - > mount

// // //api call 

// // //side effects 

// //  import React, { useEffect, useState } from 'react'
 
// //  export default function App() {
  
// //   //empty depenedency array 
// // //page re render 
// //    const [count,setCount]=  useState(0)
// //    const [counting,setCounting]= useState(10)
// //    const [text, setText]= useState("")

// //      useEffect(()=>{
// //       console.log("useEffect worked ");
      
// //     },[count])
// //    return (
// //     //html 
// //      <div>App

// //       <button onClick={()=>setCount(count+1)}>inc</button>
// //       <button onClick={()=>setCounting(counting+1)}>increase</button>
// //       <button onClick={()=>setText("hello world ")}> click me </button>
// //       {/* //page re render  */}
// //       {count}
// //      </div>
// //    )
// //  }

// // //  useEffect -> mount 
 

// // useEffect - >  handle , generate 

// // useEffect - > 3 types/ variations 

// //  dependency array  [dependency list ] // dependency list change , mounting 
// //without depenedency array  // har bar ( re rendering + mounting )
// //empty depenedency atrray [] // mouting 

// //clean up function 

// import React, { useEffect, useState } from 'react'

// export default function App() {
//   const [count,setCount] = useState(0)
// useEffect(()=>{
// // clean up function
//  let intervalID=  setInterval(()=>{
//   console.log("hello ");
  
//  }, 7000)

// return ()=>{
//   clearInterval(intervalID)
// }
// })

//   return (
//     <div>

//       <button onClick={()=>setCount(count+1)}>inc</button>
//     </div>
//   )
// }


// useState , 

import React, { useState } from 'react'
import Todo from './components/Todo'
import List from './components/List'
import Useref from './components/Useref'

export default function App() {
   const [todos, setTodos]=   useState([])
    const [editIndex, setEditIndex]=    useState(-1)
     //array 
  return (
    <div>

      <Todo todos={todos} setTodos={setTodos} editIndex={editIndex} setEditIndex={setEditIndex}/>
      {/* // todos ko update kr ske  */}
      <List todos={todos} setTodos={setTodos} editIndex={editIndex} setEditIndex={setEditIndex}/>
      {/* todos screen pr present  */}
      <Useref/>
    </div>
  )
}

//