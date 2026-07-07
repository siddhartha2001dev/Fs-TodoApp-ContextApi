import axios from 'axios';
import { createContext, useContext, useEffect, useState } from "react";
import toast from 'react-hot-toast';


//initialize context
const TodoContext = createContext()

//create provoider
export const TodoProvider = ({ children }) => {


    const [todo, setTodo] = useState([])
    const [val, setVal] = useState('')
    const [flag, setFlag] = useState(false)


    async function addTodo() {

        if (val.trim() === "") {
            toast.error("Empty Todo...")
            return
        }

        const data = {
            title: val
        }

        setFlag(false)
        const result = await axios.post("http://localhost:8000/new", data)
        console.log(result)
        setFlag(true)
        setVal('')
        toast.success(result.data.message)
    }

    async function getAll() {
        const result = await axios.get("http://localhost:8000/get")
        setTodo(result.data.data)
        console.log(result.data.data)
    }

    async function delTodo(id) {
        const result = await axios.delete(`http://localhost:8000/delete/${id}`)
        // console.log(result)
        getAll()
        toast.success(result.data.message)
    }

    async function updateTodo(id, data) {
        const result = await axios.put(`http://localhost:8000/update/${id}`, data)
        // console.log(result);
        getAll()
        toast.success(result.data.message)
    }

    useEffect(() => {
        getAll()
    }, [flag])


    return (

        <TodoContext.Provider value={{
            val,
            setVal,
            todo,
            addTodo,
            getAll,
            delTodo,
            updateTodo
        }}>

            {children}
        </TodoContext.Provider>
    )
}

export const useTodo = () => useContext(TodoContext)