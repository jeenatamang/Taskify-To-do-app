import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Mainlayout from './Components/Mainlayout.jsx';
import Dashboard from './pages/dashboard.jsx';

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Mainlayout />}>
          <Route index element={<Dashboard />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;