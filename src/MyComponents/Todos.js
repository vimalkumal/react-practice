import React from 'react'
// import {TodoItem} from  "./MyComponents/TodoItem"
import {TodoItem} from "./TodoItem";
import PropTypes from "prop-types";



export const  Todos = ({todos,onDelete}) => {
  return (
    <div className='container'>
      <h3 className='text-center my-3'>Todo List</h3>
      <div>
        {todos.length === 0 ? "No Item":
        todos.map(todo => (
          <TodoItem key={todo.sno} todo={todo} onDelete={onDelete} />
        ))}
      </div>
    </div>
  )
}
