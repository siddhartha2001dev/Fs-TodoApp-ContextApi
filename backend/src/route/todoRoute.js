import express from "express";
import { createTodo, deleteTodo, getAllTodo, updateAllTodo } from "../controller/todoController.js";
import { getTodoById } from "../controller/getById.js";

const todoRoute = express.Router()

todoRoute.post('/new', createTodo)
todoRoute.get('/get', getAllTodo)
todoRoute.delete('/delete/:id', deleteTodo)
todoRoute.put('/update/:id', updateAllTodo)
todoRoute.get('/getById/:id', getTodoById )


export default todoRoute