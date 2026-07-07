import React from 'react'
import Card from './Card'


const Mainsection = ({ todo, getAll }) => {
    return (
        <div className='max-h-[60vh] overflow-y-auto py-2'>
            {
                todo.map((item) => {
                    return <Card key={item._id} title={item.title} id={item._id} getAll={getAll} />
                })
            }
        </div>
    )
}

export default Mainsection