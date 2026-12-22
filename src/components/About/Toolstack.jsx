import React from "react";
import { Col, Row } from "react-bootstrap";
import {
  SiVisualstudiocode,
  SiAndroidstudio,
  SiVite,
  SiUnity,
  SiAseprite,
  SiExpo,
  SiGooglecloud,
  SiGooglecolab,
  SiOpenai,
} from "react-icons/si";
import { DiGit } from "react-icons/di";

const tools = [
  { Icon: SiGooglecloud, name: "Google Cloud" },
  { Icon: SiGooglecolab, name: "Google Colab" },
  { Icon: SiOpenai, name: "API de ChatGPT" },
  { Icon: SiVisualstudiocode, name: "Visual Studio Code" },
  { Icon: SiAndroidstudio, name: "Android Studio" },
  { Icon: DiGit, name: "Git" },
  { Icon: SiVite, name: "Vite" },
  { Icon: SiExpo, name: "Expo" },
  { Icon: SiUnity, name: "Unity" },
  { Icon: SiAseprite, name: "Aseprite" },
];

function Toolstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      {tools.map(({ Icon, name }) => (
        <Col xs={4} md={2} className="tech-icons" key={name} title={name}>
          <Icon />
        </Col>
      ))}
    </Row>
  );
}

export default Toolstack;
