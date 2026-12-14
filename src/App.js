import React, { useLayoutEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './pages/home';
import ProjectDetails from './pages/ProjectDetails';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(
    () => window.localStorage.getItem('theme') !== 'light'
  );

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
    window.localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  return (
    <BrowserRouter>

      <Routes>

        <Route
          path='/'
          element={
            <Home
              isDarkMode={isDarkMode}
              onToggleTheme={() => setIsDarkMode((currentMode) => !currentMode)}
            />
          }
        />
        <Route path='/projects/:id' element={<ProjectDetails />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
