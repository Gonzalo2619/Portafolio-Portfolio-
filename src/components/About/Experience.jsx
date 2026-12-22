import React from "react";
import { Row, Col } from "react-bootstrap";
import Card from "react-bootstrap/Card";

const jobs = [
  {
    company: "Edupan",
    role: "Desarrollador Full Stack",
    period: "Enero 2026 – Actualidad",
    summary:
      "Además del cargo, asumí funciones de ML Engineer y de procesamiento de datos para análisis.",
    tech: "Python, FastAPI, Next.js, Java, Spring Boot, C#, .NET Core, React, Google Cloud",
  },
  {
    company: "CODEXIA",
    role: "Desarrollador Full Stack",
    period: "Septiembre 2026 – Actualidad",
    tech: "Next.js, Supabase",
  },
  {
    company: "3D-Imagine",
    role: "Desarrollador Full Stack",
    period: "Abril 2024 – Actualidad",
    points: [
      "Integré la API de ChatGPT para atender consultas en lenguaje natural 24/7, lo que automatizó el triaje inicial del 70% de las preguntas de clientes potenciales.",
      "Desarrollé la tienda web y la aplicación Android de la empresa para cotizar y vender impresiones 3D.",
      "Diseñé para Medico24x7 una plataforma web de consultas virtuales y citas presenciales, y un software de escritorio para gestionar los expedientes médicos de sus pacientes.",
      "Entrené modelos con TensorFlow Lite en Google Colab y los integré en aplicaciones móviles para que funcionen en tiempo real en el dispositivo.",
    ],
    tech: "React, Vite, React Native, Expo, PHP, MySQL, C#, .NET, TensorFlow Lite",
  },
];

function Experience() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      {jobs.map((job) => (
        <Col md={10} key={job.company} style={{ paddingBottom: "20px" }}>
          <div
            style={{
              border: "1.7px solid rgba(200, 137, 230, 0.637)",
              borderRadius: "5px",
            }}
          >
          <Card className="quote-card-view">
            <Card.Body style={{ textAlign: "left" }}>
              <h4 style={{ marginBottom: "4px" }}>
                <strong className="purple">{job.company}</strong>
              </h4>
              <p style={{ marginBottom: "12px" }}>
                {job.role} · {job.period}
              </p>
              {job.summary && <p>{job.summary}</p>}
              {job.points && (
                <ul>
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
              <p style={{ marginBottom: 0 }}>
                <span className="purple">Tecnologías:</span> {job.tech}
              </p>
            </Card.Body>
          </Card>
          </div>
        </Col>
      ))}
    </Row>
  );
}

export default Experience;
