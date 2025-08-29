import Portfolio from '../Portfolio'
import { useEffect, useState } from "react"
import styles from './Projetos.module.css'

function Projetos(){
    const [repositorios, setRepositorios] = useState([])

        useEffect(() => {
            const buscaRepositorio = async () =>{
                const resposta = (await fetch ('https://api.github.com/users/vit0riars9/repos'))
                const dados= await resposta.json();
                setRepositorios(dados);
            }
            buscaRepositorio()
        }, [])
        console.log(repositorios)
    return(
        <section className={styles.projeto}>  
                <div className={styles.content_titulos_secoes}>
                    <h1 className={styles.titulo_secoes}>Porfolio</h1>
                    <p className={styles.subtitulo_secoes}>Meus projetos</p>
                </div>

                {
                    repositorios.length > 0 ? (
                        <section className={styles.lista}>
                            {
                                repositorios.map((repos) => (
                                    <Portfolio
                                    key={repos.id}
                                    titulo={repos.name}
                                    descricao={repos.description} 
                                    url={repos.html_url}
                                    />
                                ))
                            }
                        </section>
                    ) : ( <p>carregando repositórios...</p>)
                }
        </section>
    )
}
export default Projetos