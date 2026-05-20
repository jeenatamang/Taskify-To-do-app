import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header.jsx';

const  Mainlayout= () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Header />
      <main className="grow">
        <Outlet />
      </main>
    </div>
  );
}
export default Mainlayout;