import './App.css'
import Navbar from './components/navbar'
import Profile from './components/pages/profile'
import Projects from './components/pages/projects'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Footer from './components/footer';
import Sidenav from './components/sidenavbar';
import { useState } from 'react';
import { BsFillMouseFill } from "react-icons/bs";


function App() {
  const [issidenav, setIssidenav] = useState(false);

  const toggleSidenav = () => setIssidenav(!issidenav);

  return (
    <BrowserRouter>
      <div id='home' class="min-vh-100 w-100 bg-body position-relative overflow-x-hidden">
        <div class="h-100 position-absolute top-0">
          <Navbar toggleSidenav={toggleSidenav} />
          <Sidenav toggleSidenav={toggleSidenav} issidenav={issidenav} />
          <div class="w-100 h-13"></div>
          <div className='d-flex flex-column'>
            <Routes>
              <Route path="/" element={
                <>
                  <Profile />
                  <div class="w-100 scroll-img-div">
                    <img alt='scroll-btn' class="scroll-img" src='https://html.creativegigstf.com/qurifolio/assets/img/hero/sbutton.png' />
                    <div class="scroll-orange-circle "><BsFillMouseFill class=" scroll-mouse" /></div>
                  </div>
                  <Projects />
                </>
              } />
            </Routes>
          </div>
          <Footer />
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
