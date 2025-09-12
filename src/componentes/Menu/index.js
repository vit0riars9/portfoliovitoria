import styles from'./Menu.module.css'

function Menu(){
    return(
    
            <header className={styles.header}>
                <nav className={styles.navegacao}>
                    <a href='#home'>Home</a>
                    <a href='#sobremim'>Sobre</a>
                    <a href='#habilidades'>Habilidades</a>
                    <a href='#portfolio'>Portfólio</a>
                    <a href='#contato'>Contato</a>
                </nav>
            </header>
        
    )
}
export default Menu