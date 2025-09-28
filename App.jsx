import { useState,useEffect } from 'react'
import Navbar from './components/Navbar'
import './App.css'
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { FaSave } from "react-icons/fa";
import { v4 as uuidv4 } from 'uuid';


function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setshowFinised] = useState(true)

  useEffect(() => {
    let todoString = JSON.parse(localStorage.getItem("todos"))
    if(todoString){
      let todos = JSON.parse(localStorage.getItem("todos"))
      setTodos(todos)
    }
  }, [])
  

  const saveTols = (params) => {
    localStorage.setItem("todos",JSON.stringify(todos))
  }
  
  const handleEdit = (e,id)=>{
  let t= todos.filter(i=>i.id === id)
  setTodo(t[0].todo)
    let newtodos = todos.filter(item=>{
      return item.id!==id
    });
    setTodos(newtodos)

    saveTols()
  }
    const handleDelete = (e,id)=>{
    let newtodos = todos.filter(item=>{
      return item.id!==id
    });
    setTodos(newtodos)

     saveTols()

  }
   const handleAdd = ()=>{
    setTodos([...todos,{id: uuidv4(),todo,isCompleted: false}])
    setTodo("")

     saveTols()
  }
   const handleChange = (e)=>{
    setTodo(e.target.value)
  }
  const handleCheckbox = (e) => {
    let id=e.target.name;
    let index =todos.findIndex(item=>{
      return item.id === id;
    })
    let newtodos = [...todos];
    newtodos[index].isCompleted = !newtodos[index].isCompleted;
    setTodos(newtodos)

     saveTols()
  }
  const toggleFinished = (e) => {
    setshowFinised(!showFinished)
  }
  

  return (
    <>
    <Navbar/>
      <div className="mx-3 md:container md:mx-auto my-4 rounded-xl bg-purple-400 p-5 min-h-[60vh] md:w-2/2">
      <h1>Manage Your Todos at one pleace.</h1>
        <div className="addtodo">
          <h1 className='text-lg font-bold'>Add Todo</h1>
          <input onChange={handleChange} value={todo} type="text" className='text-black font-medium' placeholder='Enter a Task..'/>
          <button onClick={handleAdd} disabled={todo.length<=3} className='m-2 bg-amber-300 hover:bg-blue-300 disabled:bg-violet-200 hover:font-medium border-2 px-3 rounded-xl font-sans font-bold'><FaSave /></button>
        </div>
          <input onChange={toggleFinished} type="checkbox" checked={showFinished} /> Show Finished
          <h2 className='text-xl'>Yours ToDos</h2>
          <div className="todos">
            {todos.length == 0 && <div className='m-4'>No Todos to diaplay</div>}
            {todos.map(item=>{

              return (showFinished || !item.isCompleted) && <div key={item.id}className="todo flex w-1/4 justify-between">
                <div className='flex g-5 items-center'>
                  <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} id="" />
                  <div className={item.isCompleted?"line-through":""}>
                      {item.todo}
                  </div>
                </div>
                <div className="buttons flex h-full">
                  <button onClick={(e)=>handleEdit(e,item.id)} className='m-2 bg-amber-300 hover:bg-blue-300 hover:font-medium border-2 px-3 rounded-xl font-sans font-bold'><FaEdit /></button>
                  <button onClick={(e)=>{handleDelete(e,item.id)}} className='m-2 bg-amber-300 hover:bg-blue-300 hover:font-medium border-2 px-3 rounded-xl font-sans font-bold'><MdDelete /></button>
                </div>
               </div>
            })}
          </div>
      </div>
    </>
  )
}

export default App
