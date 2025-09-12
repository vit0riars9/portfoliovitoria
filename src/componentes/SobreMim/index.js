import styles from'./SobreMim.module.css'
import minhaFoto from '../../assets/minha_foto.png';
import TitulosSecoes from '../TitulosSecoes';

function SobreMim(){
    return(
            <section className={styles.sobremim} id='sobremim'>
                <>
                <TitulosSecoes titulo="Sobre Mim" subtitulo="Quem eu sou?" />
                </>

                <div className={styles.content_sobremim}>
                    <div className={styles.content_imagem_sobremim}>
                        <img 
                            className={styles.minhaFoto}
                            src={minhaFoto}
                            alt='Foto da Vitória lindaaaaa'
                        /> 
                    </div>
                    <div className={styles.content_texto_sobremim}>
                        <p className={styles.descricao_sobremim}>
                            Olá, meu nome é Vitória e sou apaixonada por tecnologia e criatividade. 
                            Sempre fui curiosa sobre como as coisas funcionam, e isso me levou ao mundo do desenvolvimento web. 
                            Comecei criando páginas simples em HTML & CSS, e aos poucos fui mergulhando em novas tecnologias 
                            que ampliaram minhas possibilidades. 
                            Hoje, trabalho como desenvolvedora fullstack, meu foco está em desenvolver aplicações e interfaces web, 
                            com atenção especial ao frontend, acessibilidade e experiência do usuário, sempre buscando transformar 
                            ideias em projetos que realmente fazem a diferença.
                        </p>
                    </div>
                </div>
            </section>
    )
}
export default SobreMim