import React from 'react';
import Header from '../Components/Header.jsx';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div className="min-h-screen bg-[#f9fafb] px-[100px] flex flex-col max-xs:px-0">
      <Header />
      <br/>
      
      {/* Main content container - applies to all pages */}
      <main className="flex-grow">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8 py-6">
          <Outlet />
        </div>
      </main>
      
      {/* <Footer /> */}
    </div>
  );
};

export default Layout;