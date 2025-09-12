import styles from './Footer.module.css'
import { FaLinkedin, FaInstagram, FaGithub } from "react-icons/fa";

function Footer(){
    return(
        <footer className={styles.footer} id='footer'>
            {/* <p>Desenvolvedora FullStack apaixonada por criar experiências digitais incríveis.</p> */}
                    <div className={styles.icones_redes_socais_footer}> 
                        <a href="#">
                            <FaLinkedin />
                        </a>
                        <a href="https://www.instagram.com/vs0uza/">
                            <FaInstagram />
                        </a>
                        <a href="https://github.com/vit0riars9">
                            <FaGithub />
                        </a>
                    </div>
            <p>© 2025 Vitória Souza. Todos os direitos reservados.</p>
        </footer>
    )
}
export default Footer