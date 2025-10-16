import React, { useEffect, useState } from 'react'
import Navbar from './Components/Navbar'
import { v4 as uuidv4 } from 'uuid';

import { FaRegEdit } from "react-icons/fa";
import { MdOutlineDelete } from "react-icons/md"; 


function App() {

  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setShowFinished] = useState(true)

  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if (todoString) {
      let todos = JSON.parse(localStorage.getItem("todos"))
      setTodos(todos)
    }
  }, [])


  const saveToLS = (p) => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }

  const togglefinished = (e) => {
    setShowFinished(!showFinished)
  }


  const handleEdit = (e, id) => {
    let t = todos.filter(i => i.id === id)
    setTodo(t[0].todo)

    let newTodos = todos.filter(item => {
      return item.id !== id
    });
    setTodos(newTodos)

    saveToLS()

  }

  const handleDelete = (e, id) => {

    let index = todos.findIndex(item => {
      return item.id === id;
    })

    let newTodos = todos.filter(item => {
      return item.id !== id
    });
    setTodos(newTodos)

    saveToLS()
  }


  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, iscompleted: false }])
    setTodo("")

    saveToLS()
  }

  const handlechange = (e) => {
    setTodo(e.target.value)
  }

  const handleCheckbox = (e) => {

    let id = e.target.name;

    let index = todos.findIndex(item => {
      return item.id === id;
    })

    let newTodos = [...todos];
    newTodos[index].iscompleted = !newTodos[index].iscompleted
    setTodos(newTodos)


    saveToLS()
  }

  return (
    <>
      <Navbar />

      {/* Main container */}

      {/* Main container for the whole todo app UI */}
      <div className="mx-3 md:container bg-slate-300 rounded-xl  md:mx-auto my-5 p-5 min-h-[80vh] md:w-1/2  shadow-2xl shadow-blue-500 " >

        {/* Big heading for the app title */}
        <h1 className='font-bold text-center text-3xl text-slate-700 '> iTask - Manage your todos at one place</h1>

        {/* ADD TODO SECTION */}

        {/* Section for adding a new todo */}
        <div className="addTodo flex flex-col gap-4 mt-3">

          {/* Label for the input box */}
          <label className="text-2xl font-bold text-slate-600" htmlFor="addTodo">Add a Todo</label>

          {/* Text input for typing the todo task */}
          <input
            onChange={handlechange}                 // Updates 'todo' state when typing
            value={todo}                              // Controlled component value
            type="text"                                 // Text input
            className='w-full rounded-md border-2 border-slate-600 px-5 py-1'       // Tailwind styling
            placeholder='Enter Your Task'                   // Grey hint text
          />


          {/* Save button to add the todo to list */}
          <button
            onClick={handleAdd}                              // Calls function to add todo
            disabled={todo.length <= 3}                       // Disabled until more than 3 chars
            className='bg-slate-600 text-white rounded-md p-2 py-1  text-sm font-bold hover:bg-slate-700 '
          >
            Save
          </button>

        </div>

        {/* Show Finished Toggle */}

        {/* Checkbox to toggle showing completed todos */}
        <input
          className='my-4'             // Margin top/bottom
          onChange={togglefinished}     // Flips showFinished state
          type="checkbox"                // Checkbox input
          checked={showFinished}            // Controlled by showFinished state
        />

        {/* Label text for the toggle checkbox */}
        <label className='mx-2' htmlFor="show">
          Show Finished
        </label>

        {/* Horizontal line for visual separation */}
        <hr className='h-[1px]  opacity-15 w-[90%] mx-auto my-2' />

        {/* TODOS LIST */}

        {/* Subheading for the todo list */}
        <h2 className='text-2xl font-bold text-slate-600'>
          Your Todos
        </h2>

        {/* Container holding all todo items */}
        <div className="todos">

          {/* Message when there are no todos */}
          {todos.length === 0 && (
            <div className='m-5'> No Todos to display </div>
          )}

          {/* Loop through each todo and display it */}
          {todos.map(item => {
            return (
              // Show item only if showFinished is true OR the item is not completed
              (showFinished || !item.iscompleted) &&

              <div
                key={item.id}                  // Unique key for React rendering
                className="todo flex  md:w-full justify-between"
              >

                {/* Left side: checkbox + todo text */}
                <div className='flex gap-5'>

                  {/* Checkbox to mark a todo complete/incomplete */}
                  <input
                    name={item.id}                     // Name attribute holds todo id
                    onChange={handleCheckbox}          // Toggles completion status
                    type="checkbox"                    // Checkbox input
                    checked={item.iscompleted}        // Controlled by iscompleted state
                  />

                  {/* Todo text, with line-through if completed */}
                  <div className={item.iscompleted ? "line-through" : ""} >
                    {item.todo}
                  </div>

                </div>
 
                {/* Right side: Edit and Delete buttons */}
                <div className="buttons flex h-full">

                  {/* Edit button */}
                  <button onClick={(e) => { handleEdit(e, item.id) }} className='bg-slate-600 text-white rounded-md p-2 py-1 m-1 text-sm font-bold hover:bg-slate-700'><FaRegEdit /> </button>

                  {/* Delete button */}
                  <button onClick={(e) => { handleDelete(e, item.id) }} className='bg-slate-600 text-white rounded-md p-2 py-1 m-1 text-sm font-bold hover:bg-slate-700'><MdOutlineDelete /></button>

                </div>

              </div>   // End of one todo item
            )  // End of return for one todo item
          })}  {/* End of todos.map */}
        </div>
      </div>

    </>
  )
}

export default App



{/* //navbar = bg-600, text-white
          //todo container = bg-300, text-600
          //buttton = bg-600, text-white, hover:bg-700 */}
