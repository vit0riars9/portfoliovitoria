import styles from'./Home.module.css'
import { FaLinkedin, FaInstagram, FaGithub } from "react-icons/fa";
import minhaFoto from '../../assets/minha_foto.png';

function Home(){
    return(
        <section className={styles.home} id='home'>

            <div className={styles.content_texto_home}>
                <h1 className={styles.titulo_home}> 👋🏾 Olá, meu</h1>
                <h1 className={styles.titulo_home}>nome é Vitória</h1>
                <h2 className={styles.subtitulo_home}>Desenvolvedora Websites!</h2>
                <p className={styles.descricao_home}>
                    Criando experiências visuais com base <br></br>
                    sólida em <strong>FullStack</strong>, apaixonada em <strong>FrontEnd</strong>.
                </p>
                <div className={styles.redes_sociais_home}>
                    <a href="#">
                            <FaLinkedin />
                    </a>
                    <a href="#https://www.instagram.com/vs0uza/">
                        <FaInstagram />
                    </a>
                    <a href="https://github.com/vit0riars9">
                        <FaGithub />
                    </a>
                </div>
            </div>
    
            <div className={styles.content_imagem_home}>
                <img 
                    className={styles.minhaFoto}
                    src={minhaFoto}
                    alt='Foto da Vitória lindaaaaa'
                /> 
            </div>
      </section>

    )
}
export default Home