import React from 'react';
import { Link, Outlet } from 'react-router-dom';

export const MainLayout = () => {
  return (
    <>
      <div className='h-screen flex flex-col justify-between '>
        <div>
          <header className="bg-amber-400 flex p-[30px] justify-center gap-5">
            <Link to={'/'}>Home</Link>
            <Link to={'/contact'}>Contact</Link>
            <Link to={'/about'}>About</Link>
            <Link to={'/profile'}>Profile</Link>
          </header>
          <main>
            <Outlet />
          </main>
        </div>

        <footer className="bg-amber-400 flex p-[30px] justify-center gap-5">Footer</footer>
      </div>
    </>
  );
};
