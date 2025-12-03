import { SinglePlayerInGamePage } from "/src/views/singlePlayerInGameView/SinglePlayerInGamePage.jsx";
import { observer } from "mobx-react-lite";
import { useState, useEffect } from "react";
import { stopSoundtrack2, playSoundClick, } from "/public/sound/soundObj";
import { redirectToHome, } from "../../utils";

const InGamePresenter = observer(
    function InGamePageRender(props) {
        // ---- redirect to homepage if user is not logged in ----
        redirectToHome(props.model.user, "/ingame", props.model);

        // ---- error handling ----
        const isPageRefresh = !window.performance || performance.navigation.type === performance.navigation.TYPE_RELOAD;
        if(!props.model.user && isPageRefresh){
            return null;
        }

        // ------------------------- set the current question --------------------------
        const currentQuestionData =
            (props.model.queryResultPromiseState.data || props.model.fetchedFromDB) &&
            props.model.currentQuestions.questions[props.model.currentQuestionIndex];

        // ------------------------- error handling -----------------------------
        const questionText = currentQuestionData ? currentQuestionData.question : "Loading...";
        const answers = currentQuestionData ? currentQuestionData.allAnswers : [];
        const crAnswer = currentQuestionData ? currentQuestionData.crAnswer : "";

        // ---- check if the current question is the last one ----
        const isLastQuestion =
            props.model.currentQuestionIndex === props.model.currentQuestions.questions.length - 1;

        // ------ components for countdown during a question ------
        const [answerClicked, setAnswerClicked] = useState(false);
        const [timeLeft, setTimeLeft] = useState(props.model.timeLeft);
        const [barWidth, setBarWidth] = useState(100);
        const [barColor, setBarColor] = useState("green");
        const [timer, setTimer] = useState(null);

        // ------ components for the next question/quiz summary button ------
        const [nextQuestionButtonVisable, setNextQuestionButtonVisable] = useState(true);
        const [quizSummaryButtonVisable, setQuizSummaryButtonVisable] = useState(false);

        // ---- color of the time bar ----
        function getColorForTime(time) {
            if (time > 8) return "green";
            if (time > 4) return "yellow";
            if (time > 1) return "red";
            return "#4b0e0e";
        }

        // ---- countdown function ----
        useEffect(() => {
            if (timer) clearInterval(timer);

            const newTimer = setInterval(() => {
                setTimeLeft((prev) => {
                    // ---- check if timer has reached 0 ----
                    if (prev <= 0) {
                        clearInterval(newTimer);
                        handleTimerEndCB();
                    }

                    // ---- update the timeLeft in the model ----
                    props.model.setTimeLeft(props.model.timeLeft - 1);

                    // ---- styling of the timebar ----
                    setBarWidth((prev - 1) / 12 * 100);
                    setBarColor(getColorForTime(prev - 1));
                    return prev - 1;
                });
            }, 1000);

            setTimer(newTimer);

            return () => clearInterval(newTimer);
        }, [props.model.timeLeft]);

        // ---- reset timer ----
        function resetTimer() {
            setTimeLeft(12);
            setBarWidth(100);
            setBarColor("green");
        }

        // ---- this happens when timer has reached 0 ----
        function handleTimerEndCB() {
            // ---- disable the ability to choose an answer ----
            props.model.setAnswerSelected(true);
            setAnswerClicked(true);

            // ---- show correct answer as green, wrong anwsers as red ----
            const buttons = document.querySelectorAll(".option-box");
            buttons.forEach((button) => {
                if (button.textContent === crAnswer) {
                    button.style.background = "#4caf50";
                } else {
                    button.style.background = "#f44336";
                }
            });
        }

        // ---- check which button to show (next question/quiz summary) ----
        function updateButtonVisibilityCB() {
            if (isLastQuestion) {
                setNextQuestionButtonVisable(false);
                setQuizSummaryButtonVisable(true);
            } else {
                setNextQuestionButtonVisable(true);
                setQuizSummaryButtonVisable(false);
            }
        }

        useEffect(() => {
            updateButtonVisibilityCB();
        }, [isLastQuestion]);

        // ---- change the color of a button based on user action ----
        function changeButtonColoursACB(event) {
            
            const clickedButton = event.target;

            const buttons = document.querySelectorAll(".option-box");
            buttons.forEach((button) => {
                if (button.textContent === crAnswer) {
                    button.style.background = "#4caf50";
                } else {
                    button.style.background = "#f44336";
                } 
                if (button.textContent === clickedButton.textContent) {
                    button.style.boxShadow = "0 0 10px white, 0 0 15px white, 0 0 20px white";
                    button.style.border = "5px solid white";
                }
            });
            
        }

        // ---- reset the color of buttons ----
        function resetButtonColoursACB() {
            const buttons = document.querySelectorAll(".option-box");
            buttons.forEach((button) => {
                button.style.backgroundColor = "";
            });
        }

        // ---- update the model and the components for view when an answer is selected ----
        function handleOptionACB(answer, event) {
            props.model.setAnswerSelected(true);
            props.model.updateScore(answer, props.model.currentQuestionIndex, props.model.timeLeft);
            setAnswerClicked(true);
            playSoundClick();
            changeButtonColoursACB(event);
            if (timer) clearInterval(timer);
        }

        // ---- update the model and the components for view when next question button is pressed ----
        function handleNextQuestionACB() {
            props.model.incrementQuestionIndex();
            props.model.setAnswerSelected(false);
            props.model.setTimeLeft(12);
            setAnswerClicked(false);
            playSoundClick();
            stopSoundtrack2();
            updateButtonVisibilityCB();
            resetButtonColoursACB();
            resetTimer();
        }

        // ---- handle endgame, update user highscore and global leaderboard ----
        function handleHighscoreUpdateACB() {
            props.model.calculateFinalScore(props.model.currentQuestions.difficulty);
            props.model.updateHighscores(
                props.model.currentQuestions.category,
                props.model.finalScore,
                props.model.currentQuestions.difficulty,
                props.model.currentQuestions.questions.length,
                props.model.numberOfCorrectAnswers
            );
            props.globalModel.updateGlobalLeaderboard(
                props.model.currentQuestions.category,
                props.model.finalScore,
                props.model.currentQuestions.difficulty,
                props.model.currentQuestions.questions.length,
                props.model.numberOfCorrectAnswers,
                props.model.user ? props.model.user.displayName : "anonymous"
            );
            props.model.endGame();
            props.globalModel.setEndGame(true);
            stopSoundtrack2();
        }

        // ---- quit the quiz ----
        function handleQuitQuizACB() {
            playSoundClick();
            stopSoundtrack2();
        }

        return (
            <SinglePlayerInGamePage
                question={questionText}
                answers={answers}
                onNextQuestionACB={handleNextQuestionACB}
                onChooseOptionACB={handleOptionACB}
                answerSelected={props.model.answerSelected}
                score={props.model.score}
                remainingQuestions={props.model.remainingQuestions(
                    props.model.currentQuestionIndex + (answerClicked ? 1 : 0)
                )}
                isLastQuestion={isLastQuestion}
                updateHighscoresACB={handleHighscoreUpdateACB}
                onQuitQuizACB={handleQuitQuizACB}
                barWidth={barWidth}
                barColor={barColor}
                nextQuestionButtonVisable={nextQuestionButtonVisable}
                quizSummaryButtonVisable={quizSummaryButtonVisable}
            />
        );
    }
);

export { InGamePresenter };
