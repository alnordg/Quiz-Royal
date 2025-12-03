import { observer } from "mobx-react-lite";
import { FinalScorePage } from "/src/views/finalScoreView/finalScorePage.jsx";
import { redirectToHome } from "../../utils";
import { playSoundClick } from "/public/sound/soundObj";

const FinalScorePagePresenter = observer(
    function FinalScoreRender(props) {
        // ------ Redirect to homepage if user is not logged in ------
        redirectToHome(props.model.user, "inFinalScore", props.model);

        // --------- Error handling ---------
        const isPageRefresh = !window.performance || performance.navigation.type === performance.navigation.TYPE_RELOAD;
        if(!props.model.user && isPageRefresh){
            return null;
        }

        function handleBackToHomeACB() {
            playSoundClick();
        }

        return (
            <FinalScorePage
            score={props.model.score}
            difficulty={props.model.currentQuestions.difficulty}
            questions={props.model.currentQuestions.questions.length}
            multiplier={props.model.getGameMultiplier(props.model.currentQuestions.difficulty)}
            quizType={props.model.getQuizType(props.model.queryParams.category)}
            correctAnswers={props.model.numberOfCorrectAnswers}
            finalScore={props.model.finalScore}
            highscoreArray={props.model.userHighscores[props.model.currentQuestions.category].topScores}
            globalScoreArray={props.globalModel.globalLeaderBoard[props.model.currentQuestions.category].topScores}
            onBackToHomeACB={handleBackToHomeACB}
            />
        );
    }
);

export { FinalScorePagePresenter };
