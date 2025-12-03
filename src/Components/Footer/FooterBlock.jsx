import NavElement from "./Nav/NavElement";
import styles from './FooterBlock.module.css';


function FooterBlock() {
    
    return (
        <>
            <footer className={styles.footer }>
                &lt;footer&gt;
                <NavElement/>
            </footer>
        </>
    )
}

export default FooterBlock;