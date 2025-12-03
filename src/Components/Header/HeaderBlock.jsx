import NavElement from "./Nav/NavElement";
import styles from "./HeaderBlock.module.css";

function HeaderBlock() {

    return (
        <>
            <header className={ styles.header }>
                &lt;header&gt;
                <NavElement />
            </header>
        </>
    )
}

export default HeaderBlock;