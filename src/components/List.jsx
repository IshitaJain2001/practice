import React, { useState } from 'react'

export default function List({todos,setTodos, setEditIndex, editIndex}) {
  

const [deletedTodos, setDeletedTodos]=    useState([])
const [isShown, setisShown] = useState(false)
  function deleteHandler(index){
    //spread operator 
   
    let newTodos=  [...todos]
    let deletedTodo= newTodos.slice(index, index+1)
    console.log(deletedTodo.toString());
    
    newTodos.splice(index,1)
    setDeletedTodos([...deletedTodos,deletedTodo.toString()])
    //2 arg -> index , 2

    setTodos(newTodos)
  }

  function restoreall(){
    setTodos([...todos, ...deletedTodos])
    setDeletedTodos([])
  }
//2

  function restoreHandler(index){
      let newTodos= [...todos,deletedTodos[index] ]
      setTodos(newTodos)
      let newDeletedTodos= [...deletedTodos]
      newDeletedTodos.splice(index,1)
      setDeletedTodos(newDeletedTodos)
  }

  function editTodo(index){
setEditIndex(index)
  }
  return (
    <div>
      {
        todos.length>0 ? 
        todos.map((todo, index)=>{
          return (
            <li>
              {todo}
<button onClick={()=>deleteHandler(index)}>delete</button>
<button onClick={()=>editTodo(index)}>edit</button>
              {/* js variable  */}
            </li>
          )
        })
        : <p> no todo added</p>
      }
      <button onClick={()=>setisShown(!isShown)}>show all deleted todos</button>

      <button onClick={restoreall}>restore all</button>
      {
        isShown?
        deletedTodos.map((todo,index)=>{
          return(
            <li> {todo}
<button onClick={()=>restoreHandler(index)}>restore</button>
            </li>
          )
        })
        : <p>your deleted todos will appear here...</p>
      }
    </div>
  )
}
