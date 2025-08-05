import React, { useState } from "react";
import "../assets/Home.css";
import heroBg from "../assets/Images/hero-bg.jpg";
import { Modal, Button } from "react-bootstrap";
import profileImg from "../assets/Images/john-doe-about.jpg"

function Home() {
  const [show, setShow] = useState(false);
  const [userData, setUserData] = useState(null);

  const handleShow = async () => {
    try {
      const res = await fetch("https://api.github.com/users/github-john-doe");
      const data = await res.json();
      setUserData(data);
      setShow(true);
    } catch (err) {
      console.error("Erreur lors de la récupération de l'utilisateur :", err);
    }
  };

  const handleClose = () => setShow(false);

  return (
    <main className="tout">
      <section className="hero" style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="hero-overlay"></div>
        <div className="hero-content text-center text-white">
          <h1>Bonjour, je suis John Doe</h1>
          <h2>Développeur web full stack</h2>
          <Button className="btn btn-danger open-button" onClick={handleShow}>
            En savoir plus
          </Button>
        </div>

        <Modal show={show} onHide={handleClose} centered size="lg">
          <Modal.Header closeButton className="bg-dark text-white">
            <Modal.Title>Mon profil GitHub</Modal.Title>
          </Modal.Header>
          <Modal.Body className="bg-dark text-white">
            {userData && (
              <div className="d-flex flex-column flex-md-row align-items-center gap-4">
                <img
                  src={userData.avatar_url}
                  alt="avatar"
                  className="rounded"
                  style={{ width: "180px", height: "180px", background: "#fff" }}
                />
                <div>
                  <p>
                    <strong><i class="bi bi-person"></i></strong>{" "}
                    <a href={userData.html_url} target="_blank"rel="noopener noreferrer"className="text-info">{userData.name || userData.login}</a>
                  </p>
                  <p><i class="bi bi-geo-alt"></i></p>
                  <p><i class="bi bi-card-text"></i>{userData.bio || ""}</p>
                  <p><i class="bi bi-box"></i> Repositories : {userData.public_repos}</p>
                  <p><i class="bi bi-people-fill"></i> Followers : {userData.followers}</p>
                  <p><i class="bi bi-people-fill"></i> Following : {userData.following}</p>
                </div>
              </div>
            )}
          </Modal.Body>
          <Modal.Footer className="bg-dark">
            <Button variant="secondary" onClick={handleClose}>
              Fermer
            </Button>
          </Modal.Footer>
        </Modal>
      </section>

      {/*Skills*/}

      <section className="about-skills-section">
        <div className="container">
          <div className="card shadow-lg">
            <div className="row g-0">
              <div className="col-md-5 about-block">
                <div className="p-3">
                  <h3>A propos</h3>
                  <hr className="my-4" style={{ height: "4px", backgroundColor: "#3247bbff", border: "none" }} />
                  <img src={profileImg}alt="John Doe" className="img-profil rounded mb-4"
                  />
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio, necessitatibus consectetur tempora perferendis nostrum, ea delectus reiciendis impedit aut iure enim placeat? Nulla, neque at?
                  </p>
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio, necessitatibus consectetur tempora perferendis nostrum, ea delectus reiciendis impedit aut iure enim placeat? Nulla, neque at?
                  </p>
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio, necessitatibus consectetur tempora perferendis nostrum, ea delectus reiciendis impedit aut iure enim placeat? Nulla, neque at?
                  </p>
                </div>
              </div>

              <div className="col-md-7 skills-block">
                <div className="p-3">
                  <h3>Mes compétences</h3>
                  <hr className="my-4" style={{ height: "4px", backgroundColor: "#3247bbff", border: "none" }} />
                  <div className="mb-3">
                    <label>HTML5 90%</label>
                    <div className="progress">
                      <div className="progress-bar bg-danger" style={{ width: "90%" }}></div>
                    </div>
                  </div>
                  <div className="mb-3">
                    <label>CSS3 80%</label>
                    <div className="progress">
                      <div className="progress-bar bg-info" style={{ width: "80%" }}></div>
                    </div>
                  </div>
                  <div className="mb-3">
                    <label>JAVASCRIPT 70%</label>
                    <div className="progress">
                      <div className="progress-bar bg-warning" style={{ width: "70%" }}></div>
                    </div>
                  </div>
                  <div className="mb-3">
                    <label>PHP 60%</label>
                    <div className="progress">
                      <div className="progress-bar bg-success" style={{ width: "60%" }}></div>
                    </div>
                  </div>
                  <div className="mb-3">
                    <label>REACT 50%</label>
                    <div className="progress">
                      <div className="progress-bar bg-primary" style={{ width: "50%" }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );

}

export default Home;