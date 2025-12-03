import { SinglePlayerPage } from "/src/views/singlePlayerView/singlePlayerPage.jsx";
import { observer } from "mobx-react-lite";
import { stopSoundtrack, playSoundClick } from "/public/sound/soundObj";

const SinglePlayerPresenter = observer(
    function SinglePlayerPageRender(props) {
        // ---- update the model when starting a game ----
        function handleStartGameACB() {
            playSoundClick();
            props.model.startGame(props.model.queryParams); 
            props.globalModel.setEndGame(false);
            props.model.setCurrentQuestionIndex(0);
            props.model.setScore(0);
            props.model.setFinalScore(0);
            props.model.setCorrectAnswers(0);
            props.model.setAnswerSelected(false);
        }
         
        // ---- update the model when user select a category ----
        function handleCategoryChangeACB(value) {
            playSoundClick();
            props.model.setCategory(value);
        }
 
        // ---- update the model when user select amount of questions ----
        function handleAmountChangeACB(value) {
            playSoundClick();
            props.model.setAmount(value);
        }
 
        // ---- update the model when user select a difficulty ----
        function handleDifficultyChangeACB(value) {
            playSoundClick();
            props.model.setDifficulty(value);
        }

        // ---- stop the music if user wants to go back to homepage ----
        function handleQuitQuizACB() {
            playSoundClick();
            stopSoundtrack();
        }

        // ---- dynamically change the allowed amount of questions based on the category the user selected ----
        function getMaxNumber() {
            const categoryIdMap = props.model.categoryIdMap;
            const difficulty = props.model.queryParams.difficulty ? props.model.queryParams.difficulty : "";
            if(props.model.queryParams.category == "") {
                return 50;
            }
            for (const categoryObj of categoryIdMap) {
                if (categoryObj.id == props.model.queryParams.category) {
                    if (difficulty === "") return 50;
                    return categoryObj[difficulty];
                }
            }
        }
        
        return (
            <SinglePlayerPage
            onStartGameACB={handleStartGameACB}
            onCategoryChangeACB={handleCategoryChangeACB}
            onAmountChangeACB={handleAmountChangeACB}
            onDifficultyChangeACB={handleDifficultyChangeACB}
            categories={props.model.categoryIdMap}
            onQuitQuizACB={handleQuitQuizACB}
            maxNumber={getMaxNumber()||50}
            />
        );

    }
);

export { SinglePlayerPresenter };
