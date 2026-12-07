import { useState } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import LoginModal from './LoginModal';
import ScrollTop from './ScrollTop';
import ChatWidget from './ChatWidget';

export default function Layout({ children }) {
  const [loginOpen, setLoginOpen] = useState(false);

  return (
    <>
      <Navbar onLoginClick={() => setLoginOpen(true)} />
      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
      {children}
      <Footer />
      <ScrollTop />
      <ChatWidget />
    </>
  );
}
