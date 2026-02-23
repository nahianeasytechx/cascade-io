import { useEffect, useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import Home from './pages/Home';
import AOS from 'aos';
import 'aos/dist/aos.css';

function App() {


  useEffect(() => {
    AOS.init({
      duration: 800,   // animation duration
      once: true,      // animate only once
      easing: "ease-out-cubic",
    });
  }, []);

  return (
    <>
      <Home />
    </>
  );
}

export default App;
