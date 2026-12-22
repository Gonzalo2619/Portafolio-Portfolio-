import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            ¡Hola a todos! Soy <span className="purple">Gonzalo Bultron </span>
            de <span className="purple"> Panamá.</span>
            <br />
            Soy <span className="purple">Ingeniero en Sistemas Informáticos</span>{" "}
            por la Universidad Latina de Panamá y trabajo como desarrollador
            Full Stack, con enfoque en inteligencia artificial y nube.
            <br />
            <br />
            En 2026 recibí el reconocimiento{" "}
            <span className="purple">Rookie of the Year</span> en Edupan, y
            actualmente sigo la ruta de Machine Learning Engineer de Google
            Skills (programa GEAR).
            <br />
            <br />
            Además de programar, ¡hay otras actividades que me encantan!
          </p>
          <ul>
            <li className="about-activity">
              <ImPointRight /> Desarrollar Videojuegos
            </li>
            <li className="about-activity">
              <ImPointRight /> Crear mis propios assets para juegos
            </li>
            <li className="about-activity">
              <ImPointRight /> Aprender nuevas tecnologías
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "¡Construye cosas que te inspiren a seguir creando!"{" "}
          </p>
          <footer className="blockquote-footer">Gonzalo</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
