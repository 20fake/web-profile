import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './pages/home';
import ProjectDetails from './pages/ProjectDetails';

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path='/' element={<Home />} />
        <Route path='/projects/:id' element={<ProjectDetails />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
