import { Home } from './pages/home';
import { Contact } from './pages/contact';
import { About } from './pages/about';
import { Route, Routes } from 'react-router-dom';
import { MainLayout } from './layout/main-layout';
import { ProductDetail } from './pages/product-detail/product-detail';
import { ProfileLayout } from './layout/profile-layout';
import { Profile } from './pages/profile/profile';
import { Address } from './pages/profile/address';
import { Orders } from './pages/profile/orders';
import { ChangeAccount } from './pages/profile/change-account';

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="contact" element={<Contact />} />
          <Route path="about" element={<About />} />
          <Route path="wiew/:id" element={<ProductDetail />} />
          <Route path="profile" element={<ProfileLayout />}>
            <Route index element={<Profile />} />
            <Route path="address" element={<Address />} />
            <Route path="orders" element={<Orders />} />
            <Route path="change-account" element={<ChangeAccount />} />
          </Route>

          <Route path="*" element={<h2>Not Found</h2>}></Route>
        </Route>
      </Routes>
    </>
  );
}

export default App;
