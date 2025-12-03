import FooterBlock from "../Components/Footer/FooterBlock";
import HeaderBlock from "../Components/Header/HeaderBlock";
import MainBlock from "./Components/Main/MainBlock";
import styles from "./HomePage.module.css";

function HomePage() {
    return (
        <>
            <div className={styles.homee }>
                <HeaderBlock />
                <MainBlock />
                <FooterBlock />
            </div>
        </>
    )
}

export default HomePage;