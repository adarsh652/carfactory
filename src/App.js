// import { useEffect, useState } from 'react';
import './App.css';
import TodoCard from './componennts/Cards/ToDoCard';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './componennts/Navbar';

function App() {
  return (
    <div className='bg-info p-4'>
      <BrowserRouter>
      <Routes>

        <Route path='/ToDoCard' element={<TodoCard/>}/>

      </Routes>
      
      </BrowserRouter>
    <TodoCard/>
    </div>

  );
}

export default App;

