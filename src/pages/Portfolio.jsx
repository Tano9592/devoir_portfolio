import React from 'react'
import {Link} from "react-router-dom"
import "../../src/assets/Portfolio.css";


import imgFreshFood from '../assets/Images/fresh-food.jpg';
import imgSushi from '../assets/Images/restaurant-japonais.jpg'
import imgZen from '../assets/Images/espace-bien-etre.jpg'
import imgCode from '../assets/Images/seo.jpg'
import imgSeo from '../assets/Images/coder.jpg'
import imgMaquette from '../assets/Images/screens.jpg'
import imgBanner from'../assets/Images/banner.jpg'



export default function Portfolio() {
    return (
    <main>
      <img src={imgBanner} className="cardbanner card-img-top" alt="banner" />
      <div className="container">
        <h1 className="text-center mb-">Portfolio</h1>
        <p className="text-center mb-4">Voici quelques-unes de mes réalisations.</p>
        
        <div className="header-underline" />
        <div className="row">

          {/* Fresh food */}
          <div className="col-12 col-sm-6 col-lg-4 mb-4">
            <div className="card folio portfolio-card h-100">
              <img src={imgFreshFood} className="card-img-top" alt="Fresh Food" />
              <div className="card-body d-flex flex-column">
                <strong className="card-title text-center">Fresh Food</strong>
                <p className="card-text text-center">Site de vente de produits frais en ligne</p>
                <a href="#" className="btn-folio portfolio-btn mx-auto mt-auto mb-2">Voir le site</a>
                <hr/>
                <p className="text-muted text-center small mb-0 mb-3">Site réalisé avec PHP et MySQL</p>
              </div>
            </div>
          </div>

          {/* AKIRA*/}
          <div className="col-12 col-sm-6 col-lg-4 mb-4">
            <div className="folio card portfolio-card h-100">
              <img src={imgSushi} className="card-img-top" alt="Restaurant Akira" />
              <div className="card-body d-flex flex-column">
                <strong className="card-title text-center">Restaurant Akira</strong>
                <p className="card-text text-center">Site de vente de produits japonais en ligne</p>
                <a href="#" className="btn-folio portfolio-btn mx-auto mt-auto mb-2">Voir le site</a>
                <hr/>
                <p className="text-muted text-center small mb-0 mb-3">Site réalisé avec WordPress</p>
              </div>
            </div>

          </div>
          <div className="col-12 col-sm-6 col-lg-4 mb-4">
            <div className="folio card portfolio-card h-100">
              <img src={imgZen} className="card-img-top" alt="Espace bien-être" />
              <div className="card-body d-flex flex-column">
                <strong className="card-title text-center">Espace bien-être</strong>
                <p className="card-text text-center">Site de relaxation et bien-être</p>
                <a href="#" className="btn-folio portfolio-btn mx-auto mt-auto mb-2">Voir le site</a>
                <hr/>
                <p className="text-muted text-center small mb-0 mb-3">Site réalisé avec LARAVEL</p>
              </div>
            </div>
          </div>

          {/*CREATION API */}
          <div className="col-12 col-sm-6 col-lg-4 mb-4">
            <div className=" folio card portfolio-card h-100">
              <img src={imgCode} className="card-img-top" alt="Création d'une API" />
              <div className="card-body d-flex flex-column">
                <strong className="card-title text-center">Création d'une API</strong>
                <p className="card-text text-center">Création d'une API RESTFUL publique</p>
                <a href="#" className="btn-folio portfolio-btn mx-auto mt-auto mb-2">Voir le site</a>
                <hr/>
                <p className="text-muted text-center small mb-0 mt-1 mb-3">PHP - SYMFONY</p>
              </div>
            </div>
          </div>

          {/*SEO */}
          <div className="col-12 col-sm-6 col-lg-4 mb-4">
            <div className="folio card portfolio-card h-100">
              <img src={imgSeo} className="card-img-top" alt="SEO" />
              <div className="card-body d-flex flex-column">
                <strong className="card-title text-center">SEO</strong>
                <p className="card-text text-center">Amélioration du référencement d'un site e-commerce</p>
                <a href="#" className="btn-folio portfolio-btn mx-auto mt-auto mb-2">Voir le site</a>
                <hr/>
                <p className="text-muted text-center small mb-0 mt-1 mb-3">Utilisation des outils SEO</p>
              </div>
            </div>
          </div>

          {/*MAQUETTE */}
          <div className="col-12 col-sm-6 col-lg-4 mb-4">
            <div className="folio card portfolio-card h-100">
              <img src={imgMaquette} className="card-img-top" alt="Maquette d'un site web" />
              <div className="card-body d-flex flex-column">
                <strong className="card-title text-center">Maquette d'un site web</strong>
                <p className="card-text text-center">Création du prototype d'un site</p>
                <a href="#" className="btn-folio portfolio-btn mx-auto mt-auto mb-2">Voir le site</a>
                <hr/>
                <p className="text-muted text-center small mb-0 mt-1 mb-3">Réalisé avec FIGMA</p>
              </div>
            </div>
          </div>
        </div>
           
      </div>

    </main>
      
  );
}