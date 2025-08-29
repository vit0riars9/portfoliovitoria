import styles from './Contato.module.css'
import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

function Contato(){
    return(
        <section className={styles.contato} id='contato'>
                <div className={styles.content_titulos_secoes}>
                    <h1 className={styles.titulo_secoes}>Contato</h1>
                    <p className={styles.subtitulo_secoes}>Fale comigo!</p>
                </div>
                <div className={styles.content_contato}>
                    <div className={styles.dados_contato}>
                        <p>
                        <FaPhoneAlt /> (14) 99786-0401
                        </p>
                        <p>
                        <MdEmail /> vitoria.r.souza@aluno.senai.br
                        </p>
                    </div>
                    <div className={styles.faleComigo}>
                        <label>Email:</label>
                        <input></input>
                        <label>Mensagem:</label>
                        <textarea></textarea>
                        <button className={styles.botao_contato}>Enviar</button>
                    </div>
                </div>
        </section>
    )

}
export default Contato