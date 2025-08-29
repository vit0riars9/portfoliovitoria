import styles from './Footer.module.css'
import { FaLinkedin, FaInstagram, FaGithub } from "react-icons/fa";

function Footer(){
    return(
        <footer className={styles.footer} id='footer'>
            <p>Desenvolvedora FullStack apaixonada por criar experiências digitais incríveis.</p>
                    <div className={styles.icones_redes_socais_footer}> 
                        <a href="#">
                            <FaLinkedin />
                        </a>
                        <a href="#">
                            <FaInstagram />
                        </a>
                        <a href="#">
                            <FaGithub />
                        </a>
                    </div>
            <p>© 2025 Vitória Souza. Todos os direitos reservados.</p>
        </footer>
    )
}
export default Footer