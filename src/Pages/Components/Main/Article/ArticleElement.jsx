import SectionElement from "./Section/SectionElement";
import styles from './ArticleElement.module.css';

function ArticleElement() {
    
    return (
        <>
            <article className={ styles.article }>
                &lt;article&gt;
                <SectionElement />
                <SectionElement />
                <SectionElement />
            </article>
        </>
    );
}

export default ArticleElement;