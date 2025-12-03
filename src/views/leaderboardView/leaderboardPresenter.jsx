import { observer } from "mobx-react-lite";
import { LeaderboardPage } from "./leaderboardPage";
import { stopSoundtrack, playSoundClick } from "/public/sound/soundObj"; 
import { useState } from "react";
import { parseCategory } from "../../quizQuestionsFetch";

const LeaderboardPagePresenter = observer(
    function LeaderboardRender(props) {

        // ----- components needed for displaying the leaderboard -----
        const [displayCategory, setDisplayCategory] = useState("Mixed");
        const [selectedCategory, setSelectedCategory] = useState("Mixed");

        // ---- display the chosen category ----
        function handleCategoryChangeACB(value) {
            playSoundClick();
            setSelectedCategory(parseCategory(value));
            setDisplayCategory(value);
        }

        // ---- navigate back to homepage ----
        function handleQuitQuizACB() {
            playSoundClick();
            stopSoundtrack();
        }

        return (
            <LeaderboardPage
            quizType={displayCategory}
            // globalScoreArray ----- display an empty leaderboard if the selected category has not been played yet -----------------
            globalScoreArray={props.globalModel.globalLeaderBoard[selectedCategory] ? props.globalModel.globalLeaderBoard[selectedCategory].topScores : props.globalModel.emptyLeaderBoard}
            categories={props.model.categoryIdMap}
            onCategoryChangeACB={handleCategoryChangeACB}
            onQuitQuizACB={handleQuitQuizACB}
            />
        );
    }
);

export { LeaderboardPagePresenter };