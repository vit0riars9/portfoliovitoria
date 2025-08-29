import styles from './Portfolio.module.css'
import { IoLogoCss3, IoLogoJavascript } from "react-icons/io";
import { FaHtml5, FaReact, FaArrowRight  } from "react-icons/fa";
import { Link } from 'react-router-dom';

function Portfolio({titulo, descricao,url}){
    return(
        <section className={styles.card} id='portfolio'>

             <h3 >{titulo}</h3>
             <p>{descricao}</p>
             <div className={styles.card_footer}>
                <div className={styles.card_icones}>
                    <div className={styles.icones_portfolio}>
                        <FaHtml5 />
                    </div>
                    <div className={styles.icones_portfolio}>
                        <IoLogoCss3 />
                    </div>
                    <div className={styles.icones_portfolio}>
                        <IoLogoJavascript />
                    </div>
                    <div className={styles.icones_portfolio}>
                        <FaReact />
                    </div>
                </div>
                <div className={styles.btn}>
                    <Link to={url}  className={styles.btn_link_portfolio}>
                        <FaArrowRight />
                    </Link>
                </div> 
             </div>
        </section>
    )
}
export default Portfolio