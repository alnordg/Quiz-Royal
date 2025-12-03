import "/src/views/singlePlayerInGameView/singlePlayerInGame.css";

export function SinglePlayerInGamePage(props) {
    function handleOptionACB(answer, event) {
        props.onChooseOptionACB(answer, event);
    }

    function handleNextQuestionACB() {
        props.onNextQuestionACB();
        window.location.hash = "#/count";
    }

    function handleQuitQuizACB() {
        props.onQuitQuizACB();
        window.location.hash = "#/";
    }

    function handleViewScoreboardACB() {
        props.updateHighscoresACB();
        window.location.hash = "#/finalscorepage";
    }

    return (
        <>
            <div className="ingame-container">
                {/* Timer */}
                <div className="timer-bar-container">
                    <div
                        className="timer-bar"
                        style={{
                            width: `${props.barWidth}%`,
                            backgroundColor: props.barColor,
                        }}
                    ></div>
                </div>

                <h1 className="score">Points: {props.score}</h1>
                <div className="scoreboard">
                    <div className="questions-left">
                        <span>Questions Left:</span>{" "}
                        <strong>{props.remainingQuestions}</strong>
                    </div>
                    <button className="quit-quiz-button" onClick={handleQuitQuizACB}>
                        Quit Quiz
                    </button>
                </div>

                {/* Question Box */}
                <div className="question-box">
                    <h2 className="question-text">{props.question}</h2>
                </div>

                {/* Options */}
                <div className="options-container">
                    {props.answers.length === 0 ? (
                        <div>Loading options...</div>
                    ) : (
                        props.answers.map((answer, index) => (
                            <button
                                key={index}
                                className={"option-box option" + (index + 1)}
                                onClick={() => handleOptionACB(answer, event)}
                                disabled={props.answerSelected}
                            >
                                {answer}
                            </button>
                        ))
                    )}
                </div>
            </div>

            {/* Next Question Button */}
            {props.nextQuestionButtonVisable && (
                <div className="next-question-container">
                    <button
                        className="next-question-button"
                        onClick={handleNextQuestionACB}
                        disabled={!props.answerSelected}
                    >
                        Next Question
                        <div className="arrow-circle">
                            <span>&#8250;</span>
                        </div>
                    </button>
                </div>
            )}

            {/* Quiz Summary Button */}
            {props.quizSummaryButtonVisable && (
                <div className="quiz-summary-container">
                    <button
                        className="quiz-summary-button"
                        onClick={handleViewScoreboardACB}
                        disabled={!props.answerSelected}
                    >
                        Quiz Summary
                        <div className="arrow-circle">
                            <span>&#8250;</span>
                        </div>
                    </button>
                </div>
            )}
        </>
    );
}
