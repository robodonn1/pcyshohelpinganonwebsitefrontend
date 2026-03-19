
import Links from '../Links/Links';
import Logo from '../Logo/Logo';
import styles from './Footer.module.css';

function Footer() {
    return (
        <>
            <footer>
                <div className={styles.footer}>
                    <div className={styles.footerInfo}>
                        <Logo />
                        <p>Безопасное пространство для обмена переживаниями и получения професиональной психологической поддержки</p>
                    </div>
                    <div className={styles.footerNavigation}>
                        <Links/>
                    </div>  
                </div>
            </footer>
        </>
    );
}

export default Footer;