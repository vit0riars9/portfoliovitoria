import React from "react";
import styles from "./TitulosSecoes.module.css";

const TitulosSecoes = ({ titulo, subtitulo }) => {
  return (
    <div className={styles.content_titulos_secoes}>
      <h1 className={styles.titulo_secoes}>{titulo}</h1>
      <p className={styles.subtitulo_secoes}>{subtitulo}</p>
    </div>
  );
};

export default TitulosSecoes;
