import { useState } from "react";
import styles from "./Habilidades.module.css";
import { FaCode, FaServer, FaPencilRuler } from "react-icons/fa";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import TitulosSecoes from "../TitulosSecoes";

export default function Habilidades() {
  const [open, setOpen] = useState({
    frontend: false,
    backend: false,
    designer: false,
  });

  const toggle = (section) => {
    setOpen((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  return (
    <section className={styles.content_habilidades} id="habilidades">
        <>
            <TitulosSecoes titulo="Habilidades" subtitulo="Ferramentas e tecnologias que domino" />
        </>

      {/* FRONT-END */}
      <div className={styles.box}>
        <div className={styles.header} onClick={() => toggle("frontend")}>
          <div className={styles.icon_title}>
            <FaCode className={styles.icon} />
            <div>
              <h3>Front-End</h3>
              <p>Mais que 2 anos</p>
            </div>
          </div>
          {open.frontend ? <FiChevronUp /> : <FiChevronDown />}
        </div>
        {open.frontend && (
          <div className={styles.skills}>

            <div className={styles.skill}>
                <div className={styles.skill_header}>
                    <p>HTML</p>
                    <p>90%</p>
                </div>
                <div className={styles.bar}><div style={{ width: "90%" }} /></div>
            </div>

            <div className={styles.skill}>
                <div className={styles.skill_header}>
                    <p>CSS</p>
                    <p>70%</p>
                </div>
                <div className={styles.bar}><div style={{ width: "70%" }} /></div>
            </div>

            <div className={styles.skill}>
                <div className={styles.skill_header}>
                    <p>JavaScript</p>
                    <p>60%</p>
                </div>
                <div className={styles.bar}><div style={{ width: "60%" }} /></div>
            </div>

            <div className={styles.skill}>
                <div className={styles.skill_header}>
                    <p>React</p>
                    <p>75%</p>
                </div>
                <div className={styles.bar}><div style={{ width: "75%" }} /></div>
            </div>
          </div>
        )}
      </div>

      {/* BACK-END */}
      <div className={styles.box}>
        <div className={styles.header} onClick={() => toggle("backend")}>
          <div className={styles.icon_title}>
            <FaServer className={styles.icon} />
            <div>
              <h3>Back-End</h3>
              <p>Mais que 2 anos</p>
            </div>
          </div>
          {open.backend ? <FiChevronUp /> : <FiChevronDown />}
        </div>
        {open.backend && (
          <div className={styles.skills}>

            <div className={styles.skill}>
                <div className={styles.skill_header}>
                    <p>NodeJS</p>
                    <p>65%</p>
                </div>
                <div className={styles.bar}><div style={{ width: "60%" }} /></div>
            </div>

            <div className={styles.skill}>
                <div className={styles.skill_header}>
                    <p>SQL</p>
                    <p>55%</p>
                </div>
                <div className={styles.bar}><div style={{ width: "55%" }} /></div>
            </div>

            <div className={styles.skill}>
                <div className={styles.skill_header}>
                    <p>C#</p>
                    <p>75%</p>
                </div>
              <div className={styles.bar}><div style={{ width: "70%" }} /></div>
            </div>
          </div>
        )}
      </div>

      {/* DESIGNER */}
      <div className={styles.box}>
        <div className={styles.header} onClick={() => toggle("designer")}>
          <div className={styles.icon_title}>
            <FaPencilRuler className={styles.icon} />
            <div>
              <h3>Designer</h3>
              <p>Mais que 5 anos</p>
            </div>
          </div>
          {open.designer ? <FiChevronUp /> : <FiChevronDown />}
        </div>
        {open.designer && (
          <div className={styles.skills}>

            <div className={styles.skill}>
                <div className={styles.skill_header}>
                    <p>Figma</p>
                    <p>80%</p>
                </div>
                <div className={styles.bar}><div style={{ width: "80%" }} /></div>
            </div>

            <div className={styles.skill}>
                <div className={styles.skill_header}>
                    <p>Photoshop</p>
                    <p>70%</p>
                </div>
                <div className={styles.bar}><div style={{ width: "70%" }} /></div>
            </div>

            <div className={styles.skill}>
                <div className={styles.skill_header}>
                    <p>Canva</p>
                    <p>85%</p>
                </div>
                <div className={styles.bar}><div style={{ width: "85%" }} /></div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
