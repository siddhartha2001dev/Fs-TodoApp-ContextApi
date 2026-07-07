import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import axios from "axios"
import Mainsection from '../Components/Mainsection'
import toast from 'react-hot-toast'
import { useTodo } from '../Context/TodoContext'

const Home = () => {


  const { val, setVal, todo, addTodo, getAll } = useTodo()
  return (

    <>

      <Header />
      <div className='text-center m-4' >
        <input className='bg-gray-200 text-black m-3 p-2 rounded-lg' type='text' value={val} placeholder='Enter Title' onChange={(e) => setVal(e.target.value)}

          onKeyDown={(e) => {
            if (e.key === "Enter") {
              addTodo()
            }
          }}

        />

        <button className='bg-green-500 p-2 rounded-md px-3 text-white font-semibold' onClick={addTodo}>Add</button>
      </div>
      <Mainsection todo={todo} getAll={getAll} />
      <Footer />

    </>
  )

}

export default Home