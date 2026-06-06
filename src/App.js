import logo from './logo.svg';
import './App.css';
import Header from  "./MyComponents/Header"
import {Todos} from  "./MyComponents/Todos"
import {AddTodo} from "./MyComponents/AddTodo"
import {About} from "./MyComponents/About"
import {Footer} from  "./MyComponents/Footer"
import React,{useState,useEffect} from 'react';
import {
    BrowserRouter as Router,
    Routes,
    Route
} from "react-router-dom";


function App() {
  let initTodo;
  if(localStorage.getItem("todos")===null){
    initTodo = [];
  }else{
    initTodo = JSON.parse(localStorage.getItem("todos"));
  }

  const onDelete = (todo) =>{
    console.log("call delete",todo)
    setTodos(todos.filter((e)=>{
      return e!==todo;
    }));
  }
  // let todos = [
  const addTodo = (title,desc) =>{
    console.log("call.."+title+" "+desc)
    let sno = 0
    if(todos.length!=0){
      sno = todos[todos.length-1].sno + 1; 
    }
    const myTodo = {
      sno : sno,
      title : title,
      desc : desc,
    }
    setTodos([...todos,myTodo]);
  }
  const [todos,setTodos] = useState(initTodo);
   useEffect(()=>{
      localStorage.setItem("todos",JSON.stringify(todos))  
    },[todos])
  return (
    <>
      <Router>
      <Header title="My List" searchBar={false}/>

      <Routes>
        <Route   path="/" element={
          <>
            <AddTodo addTodo={addTodo} />
            <Todos todos = {todos} onDelete = {onDelete}/>
          </>
        }></Route>
        <Route path="/about" element={<About/>}>
         </Route>

      </Routes>

      <Footer/>
      </Router>
    </>
  );
}

export default App;
