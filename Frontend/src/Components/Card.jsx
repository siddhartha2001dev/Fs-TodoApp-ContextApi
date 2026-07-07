import React, { useState } from 'react'
import DeleteModal from './DeleteModal'
import { Link } from 'react-router-dom'
import { IoTrashBin } from "react-icons/io5";
import { FaEdit } from "react-icons/fa";
import { useTodo } from '../Context/TodoContext';


const Card = ({ title, id, getAll }) => {

    const {delTodo} = useTodo()

    const [delModal, setDelModal] = useState(false)
    const [todoId, setTodoId] = useState(null)

    function handleDelete() {
        setDelModal(true)
        setTodoId(id)
    }
    

    return (
        <div className='bg-blue-200 flex items-center justify-between gap-5 mb-2 w-64 m-auto p-3 rounded-lg shadow-sm'>

            <div className='max-w-[120px] overflow-x-auto whitespace-nowrap scrollbar-thin'>
                <span className='text-lg font-medium text-gray-800'>{title}</span>
            </div>

            <div className='flex gap-2 shrink-0'>

                <Link to={`/edit/${id}`}>
                    <button className='bg-green-500 hover:bg-green-600 text-white text-sm font-medium px-3 py-1 rounded-md transition-colors'>
                        <FaEdit />
                    </button>
                </Link>

                <button
                    onClick={handleDelete} 
                    className='bg-red-500 hover:bg-red-600 text-white text-sm font-medium px-3 py-1 rounded-md transition-colors'

                >
                    <IoTrashBin />
                </button>

            </div>

            {delModal && <DeleteModal id={todoId} setDelModal={setDelModal} getAll={getAll} />}
        </div>
    )
}


export default Card