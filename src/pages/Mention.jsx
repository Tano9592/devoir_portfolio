import React from "react";
import "../../src/assets/Mention.css";
import {Link} from "react-router-dom"

const Mention = () => {
  return (
    <div className="legal-notice-container">
      <meta name="robots" content="noindex, nofollow" />

      <header className="legal-header">
        <h1>Mentions légales</h1>
        <div className="header-underline" />
      </header>

      <div className="accordion legal-accordion">
        <div className="accordion-item">
          <h2 className="accordion-header" id="editorHeading">
            <button
              className="accordion-button"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#editorCollapse"
              aria-expanded="true"
              aria-controls="editorCollapse"
            >
              Editeur du site
            </button>
          </h2>
          <div
            id="editorCollapse"
            className="accordion-collapse collapse show"
            aria-labelledby="editorHeading"
            data-bs-parent="#legalAccordion"
          >
            <div className="accordion-body">
              <strong>John Doe</strong>
              <div>
                <span role="img" aria-label="address"><i class="bi bi-map"></i></span> 40 rue Laure Diebold
                <br /><i class="bi bi-geo-alt-fill"></i>69009 Lyon, France<br />
                <span role="img" aria-label="phone"><i class="bi bi-telephone"></i></span> 10 20 30 40 50<br />
                <span role="img" aria-label="email"><i class="bi bi-envelope"></i></span> john.doe@gmail.com
              </div>
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h2 className="accordion-header" id="hostHeading">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#hostCollapse"
              aria-expanded="false"
              aria-controls="hostCollapse"
            >
              Hébergeur
            </button>
          </h2>
          <div
            id="hostCollapse"
            className="accordion-collapse collapse"
            aria-labelledby="hostHeading"
            data-bs-parent="#legalAccordion"
          >
            <div className="accordion-body">
              <strong>alwaysdata</strong>
              <div>
                91 Rue du Faubourg Saint-Honoré, 75008 Paris<br />
                <span role="img" aria-label="web"><i class="bi bi-globe-americas"></i></span> <a href="https://www.alwaysdata.com" target="_blank" rel="noopener noreferrer">www.alwaysdata.com</a>
              </div>
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h2 className="accordion-header" id="creditsHeading">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#creditsCollapse"
              aria-expanded="false"
              aria-controls="creditsCollapse"
            >
              Crédits
            </button>
          </h2>
          <div
            id="creditsCollapse"
            className="accordion-collapse collapse"
            aria-labelledby="creditsHeading"
            data-bs-parent="#legalAccordion"
          >
            <div className="accordion-body">
              <strong>Crédits</strong>
              <div>
                Ce site a été réalisé par John Doe, étudiant au <a href="https://www.centre-europeen-formation.fr/" target="_blank" rel="noopener noreferrer">Centre Européen de formation</a>.<br />
                <em>Les images utilisées sur ce site sont libres de droits et ont été obtenues sur le site <a href="https://pixabay.com" target="_blank" rel="noopener noreferrer">Pixabay</a>.</em><br />
                <em>La favicon de ce site a été fournie par <a href="https://www.flaticon.com/free-icons/john-doe" target="_blank" rel="noopener noreferrer">John doe Icons erstellt von Freepik - Flaticon</a>.</em>
              </div>
            </div>
          </div>
        </div>
      </div>


    </div>
  );
};

export default Mention;