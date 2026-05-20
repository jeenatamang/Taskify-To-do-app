import React from 'react';
import { Link } from 'react-router-dom';


const Header= () => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <Link to="/" className="text-xl font-bold text-blue-600 tracking-tight">
              Taskify
            </Link>
          </div>
          <nav className="flex space-x-4">
            <Link to="/" className="text-sm font-medium text-gray-700 hover:text-blue-600 transition">
              Dashboard
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
export default Header;