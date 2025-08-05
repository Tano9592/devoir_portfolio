import React,{useState} from 'react';
import './App.css';
import {Routes, Route,Link} from "react-router-dom"



import Home from './pages/Home';
import Service from './pages/Service';
import Mention from './pages/Mention';
import Portfolio from './pages/Portfolio';
import Contact from './pages/Contact';






 export function App() {
  return (
    <div className='navigation'>
      <header>
          <nav class="navbar navbar-expand-lg text-white bg-dark">
            <div class="container-fluid">
              <a class="navbarbrand " href="#">JOHN DOE</a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                  <span class="menu-burger navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
                  <ul className="navbar-nav ms-auto">
                    <li className="nav-item mx-0 mx-lg-1">
                      <Link className="navlink py-3 px-0 px-lg-3 rounded" to="/Home">HOME</Link>
                    </li>
                    <li className="nav-item mx-0 mx-lg-1">
                      <Link className="navlink py-3 px-0 px-lg-3 rounded" to="/Service">SERVICES</Link>
                    </li>
                    <li className="nav-item mx-0 mx-lg-1">
                      <Link className="navlink py-3 px-0 px-lg-3 rounded" to="/Portfolio">PORTFOLIO</Link>
                    </li>
                    <li className="nav-item mx-0 mx-lg-1">
                      <Link className="navlink py-3 px-0 px-lg-3 rounded" to="/Contact">CONTACT</Link>
                    </li>
                    <li className="nav-item mx-0 mx-lg-1">
                      <Link className="navlink py-3 px-0 px-lg-3 rounded" to="/Mention">MENTIONS LEGALES</Link>
                    </li>
                  </ul>

                </div>
              </div>
            </nav>

            <Routes>
              <Route path='/Home' element={<Home/>}></Route>
              <Route path='/Service' element={<Service/>}></Route>
              <Route path='/Mention' element={<Mention/>}></Route>
              <Route path='/Portfolio' element={<Portfolio/>}></Route>
              <Route path='/Contact' element={<Contact/>}></Route>
            </Routes>
      </header>     
            <footer className="footer mt-5">
              <div className="container py-4 text-white">
                <div className="row">
                  <div className="col-md-4 mb-3">
                    <h6>John Doe</h6>
                    <ul className="list-unstyled">
                      <li>Accueil</li>
                      <li>40 rue Laure Ebadied</li>
                      <li>69000 Lyon, France</li>
                      <li>10:00-19:00</li>
                    </ul>
                    <div>
                      <Link to="#" className=" me-2 text-white"><i className="bi bi-twitter"></i></Link>
                      <Link to="#" className="me-2 text-white"><i className="bi bi-github"></i></Link>
                      <Link to="#" className="text-white"><i className="bi bi-linkedin"></i></Link>
                    </div>
                  </div>
                  <div className="col-md-4 mb-3">
                    <h6>Liens utiles</h6>
                    <ul className="list-unstyled">
                      <li><Link to="./Home" className="text-white">Accueil</Link></li>
                      <li><Link to="./Service" className="text-white">Services</Link></li>
                      <li><Link to="./Contact" className="text-white">Contact</Link></li>
                      <li><Link to="./Mention" className="text-white">Mentions légales</Link></li>
                    </ul>
                  </div>
                  <div className="col-md-4 mb-3">
                    <h6>Mes dernières réalisations</h6>
                    <ul className="list-unstyled">
                      <li><Link to="../Portfolio" className="text-white">FreshFood</Link></li>
                      <li><Link to="../Portfolio" className="text-white">Restaurant Area</Link></li>
                      <li><Link to="../Portfolio" className="text-white">SEO</Link></li>
                      <li><Link to="../Portfolio" className="text-white">Création d’une API</Link></li>
                      <li><Link to="../Portfolio" className="text-white">Maquette d’un site</Link></li>
                    </ul>
                  </div>
                </div>
              </div>
            </footer> 
    </div>  
  );
}

export default App;