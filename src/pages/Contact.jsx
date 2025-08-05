import React from 'react'
import "../../src/assets/Contact.css";
import {Link} from "react-router-dom"

const Contact = () => {
  return (
    <div className="contact-page">
        <div className='title'>
          <h1 className="contact-title">Contact</h1>
          <p className="contact-subtitle">
          Pour me contacter en vue d’un entretien ou d’une future collaboration, merci de remplir le formulaire de contact.
          </p>
          <div className="underline"/>        
        </div>
      {/* Main content */}
      
      <main className="main-content">

        <div className="contact-container">
          <div className="form-section">
            <h2>Formulaire de contact</h2>
            <hr />    
            <form className="contact-form">
              <input type="text" name="name" placeholder="Votre nom" required />
              <input type="email" name="email" placeholder="Votre adresse email" required />
              <input type="tel" name="phone" placeholder="Votre numéro de téléphone" required />
              <input type="text" name="subject" placeholder="Sujet" required />
              <textarea name="message" placeholder="Votre message" required rows={12}></textarea>
              <button type="submit">Envoyer</button>
            </form>
          </div>
          <div className="info-section">
            <h2>Mes coordonnées</h2>
            <hr />
            <div className="contact-info">
              <div>
                <strong>John Doe</strong>
                <div><span role="img" aria-label="address"><i class="bi bi-map"></i></span> 40 rue Laure Diebold</div>
                <div><i class="bi bi-geo-alt-fill"></i>69009 Lyon, France</div>
                <div><span role="img" aria-label="phone"><i class="bi bi-telephone"></i></span> 10 20 30 40 50</div>
                <div><span role="img" aria-label="email"><i class="bi bi-envelope"></i></span> john.doe@gmail.com</div>
              </div>
              <div className="map-container">
                <iframe
                  src="https://www.google.com/maps?q=40+rue+Laure+Diebold,+69009+Lyon,+France&output=embed"
                  width="100%"
                  height="500"    
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </main>  
    </div>
  );
  
}

export default Contact
