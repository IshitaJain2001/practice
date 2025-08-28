 import React, { useEffect, useState } from 'react'
 
 export default function Todo({todos,setTodos,editIndex,setEditIndex}) {
const [text,setText]=     useState("")

useEffect(()=>{
if(editIndex != -1){
  setText(todos[editIndex])
}
}, [editIndex])


function updateTodo(){
  //splice 

  // beech m se htana , replace 
 let newTodos= [...todos]
 
 newTodos.splice(editIndex,1, text)
 setTodos(newTodos);
setEditIndex(-1)
}
function addHandler(){
if(text.trim() != "" && !todos.includes(text)){
    setTodos([...todos, text ])
}
else{
  if(text.trim()==""){
    alert("kch likh do ")
  }
  else{
    alert("duplicate todo")
  }
}

setText("")
}
   return (
     <div>
        <input type="text" onChange={(e)=>setText(e.target.value)} value={text}/>
        {
          editIndex != -1 ?
          <button onClick={updateTodo}>update </button>
          : <button onClick={addHandler}>add todo </button>
        }
        
     </div>
   )
 }
 

 //useRef 
  
 //  hook fC - reference - hold , css implementation , doc .style.back="ben"
 //direct dom manipulate 
 // value (mutable ), re rendering 
 //state - immutable , re rendering 
