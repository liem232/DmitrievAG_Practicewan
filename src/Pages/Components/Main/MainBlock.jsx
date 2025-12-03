import ArticleElement from "./Article/ArticleElement";
import AsideElement from "./Aside/AsideElement";
import styles from './MainBlock.module.css';

function MainBlock() {
    return (
        <>
            <main className={styles.main }>
                &lt;main&gt;
                <div>
                    <ArticleElement />
                    <AsideElement />
                </div>
            </main>
        </>
    );
}

export default MainBlock;