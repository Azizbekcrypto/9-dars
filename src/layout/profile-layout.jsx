import { Link, Outlet } from 'react-router-dom';

export const ProfileLayout = () => {
  return (
    <div className="flex">
      <div className="h-[80vh] w-[300px] bg-amber-400 flex flex-col gap-10">
        <Link to={'/profile'}>Profile</Link>
        <Link to={'/profile/orders'}>Order</Link>
        <Link to={'/profile/change-account'}>Change Account</Link>
        <Link to={'/profile/address'}>Address</Link>
      </div>

      <div className='p-5'>
        <Outlet />
      </div>
    </div>
  );
};
