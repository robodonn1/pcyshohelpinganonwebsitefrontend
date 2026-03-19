import { useOutletContext } from "react-router-dom";
import FunctionsBlock from "./Components/FunctionsBlock/FunctionsBlock";
import HeroBlock from "./Components/HeroBlock/HeroBlock";
import HowItWorkBlock from "./Components/HowItWorkBlock/HowItWorkBlock";
import ReviewsBlock from "./Components/ReviewsBlock/ReviewsBlock";
import styles from './HomePage.module.css';

function HomePage() {
    const { user } = useOutletContext();

    return (
        <>
            <div className={styles.homePageBg}>
                <div className={styles.homePage}>
                    <HeroBlock isGuest={!!user && user.isGuest} />
                    <FunctionsBlock user={!!user && user} />
                </div>
            </div>
        </>
    );
}

export default HomePage;