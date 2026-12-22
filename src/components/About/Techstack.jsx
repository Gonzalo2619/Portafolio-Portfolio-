import React from "react";
import { Col, Row } from "react-bootstrap";
import {
  DiJavascript1,
  DiReact,
  DiPython,
  DiJava,
  DiPhp,
} from "react-icons/di";
import {
  SiCsharp,
  SiNextdotjs,
  SiFastapi,
  SiSpringboot,
  SiDotnet,
  SiTensorflow,
  SiMysql,
  SiOracle,
  SiSupabase,
  SiRedis,
} from "react-icons/si";

const skills = [
  { Icon: DiPython, name: "Python" },
  { Icon: DiJava, name: "Java" },
  { Icon: SiCsharp, name: "C#" },
  { Icon: DiPhp, name: "PHP" },
  { Icon: DiJavascript1, name: "JavaScript" },
  { Icon: DiReact, name: "React y React Native" },
  { Icon: SiNextdotjs, name: "Next.js" },
  { Icon: SiFastapi, name: "FastAPI" },
  { Icon: SiSpringboot, name: "Spring Boot" },
  { Icon: SiDotnet, name: ".NET Core" },
  { Icon: SiTensorflow, name: "TensorFlow Lite" },
  { Icon: SiMysql, name: "MySQL" },
  { Icon: SiOracle, name: "Oracle Database" },
  { Icon: SiSupabase, name: "Supabase" },
  { Icon: SiRedis, name: "Redis" },
];

function Techstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      {skills.map(({ Icon, name }) => (
        <Col xs={4} md={2} className="tech-icons" key={name} title={name}>
          <Icon />
        </Col>
      ))}
    </Row>
  );
}

export default Techstack;
