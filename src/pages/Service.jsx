import React from 'react'
import heroBg from "../assets/Images/banner.jpg"; 
import "../../src/assets/Services.css";
import {Link} from "react-router-dom"



const Service = () => {
  return (
    <div>
          {/* Hero Section */}
      <section className="hero-section">
        <img src={heroBg} alt="Hero" className="hero-img" />
      </section>

      {/* Main */}
      <main className="main-contenue">
        <h1>Mon offre de services</h1>
        <p className="subtitle">
          Voici les prestations sur lesquelles je peux intervenir
        </p>
        <div className="underline" />

        <div className="card-group">
          <div className="service-card">
            <div className="service-icon">
              {/* ICON PINCEAU */}
              <i class="bi bi-brush"></i>
            </div>
            <h2>UX Design</h2>
            <p>
              L’UX Design est une discipline qui consiste à concevoir des produits (sites web, applications mobiles,
              logiciels, objets connectés, etc.) en plaçant l’utilisateur au centre des préoccupations. L’objectif est de rendre
              l’expérience utilisateur la plus fluide et agréable possible.
            </p>
          </div>

          <div className="service-card">
            <div className="service-icon">
              {/* ICON CODE */}
              <i class="bi bi-code-slash"></i>
            </div>
            <h2>Développement web</h2>
            <p>
              Le développement de sites web consiste à créer des sites internet en utilisant des langages de programmation (HTML, CSS, JavaScript, PHP, etc.) et des frameworks (Bootstrap, React, Angular, etc.).
            </p>
          </div>

          <div className="service-card">
            <div className="service-icon">

              
              {/* ICON RECHERCHE */}
              <i class="bi bi-search"></i>
            </div>
            <h2>Référencement</h2>
            <p>
              Le référencement naturel (SEO) est une technique qui consiste à optimiser un site web pour le faire remonter dans les résultats des moteurs de recherche (Google, Bing, Yahoo, etc.). L’objectif est d’attirer un maximum de visiteurs qualifiés sur le site.
            </p>
          </div>
        </div>
      </main>


    </div>
  )
}

export default Service
