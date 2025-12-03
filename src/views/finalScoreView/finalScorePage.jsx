import "/src/views/finalScoreView/finalScore.css";

export function FinalScorePage(props) {

    function handleBackToHomeACB() {
        props.onBackToHomeACB();
        window.location.hash = "#/";
    }

    return (
        <div className="final-score-container">
            {/* Topbar */}
            <div className="header-container">
                <h1 className="header">Quiz Summary</h1>
            </div>
            <div className="back-to-menu-container">
            <button className="back-to-menu" onClick={handleBackToHomeACB}>
                Back to Menu
            </button>
        </div>
        <div className="container">
            <div className="content1">
                <div className="quiz-results">
                    <h2 className="h2">Quiz Results:</h2>
                    <ul>
                        <li>Quiz type: <span className="result-options">{props.quizType}</span></li>
                        <li >Difficulty: <span className={getDifficultyClass(props.difficulty)}>{props.difficulty}</span></li>
                        <li>Difficulty Multiplier: <span className={getDifficultyClass(props.difficulty)}>{props.multiplier}</span></li>
                        <li>Total Questions: <span className="result-options">{props.questions}</span></li>
                        <li>Correct Answers: <span className="result-options">{props.correctAnswers}</span></li>
                        <li>Total Points Earned: <span className="result-options">{props.score}</span></li>
                        <h2 className="h2-final">Final Score: <span className="h2-final-glow">{props.finalScore}</span></h2>
                    </ul>
                </div>
            </div>
            <div className="content2">
                <div className="your-highscores">
                    <h2 className="h2-margin">
                        <span className="h2">Your High Scores:</span>
                        <span className="h2-type"> {props.quizType}</span>
                    </h2>
                    <h3 className="h3">
                        <span className="rank-position">rank</span>
                        <span className="difficulty-position">Difficulty</span>
                        <span className="answers-position">Total</span>
                        <span className="score-position">score</span>
                    </h3>
                    <ul>
                        {props.highscoreArray.map(highscoreCB)}
                    </ul>
                </div>
                <div className="global-leaderboard">
                    <h2 className="h2-margin">
                        <span className="h2">Global Leaderboard:</span>
                        <span className="h2-type"> {props.quizType}</span>
                    </h2>
                    <li className="h31">
                        <span className="scoreboard-position">rank</span>
                        <span className="scoreboard-position1">Username</span>
                        <span className="scoreboard-position2">Difficulty</span>
                        <span className="scoreboard-position3">Total</span>
                        <span className="scoreboard-position4">score</span>
                    </li>
                <div className="global-leaderboard1">
                    <ul>
                        {props.globalScoreArray.map(globalScoreCB)}
                    </ul>
                </div>
                </div>
            </div>
        </div>
            {/* Bottom Bar */}
        </div>
    );

    function highscoreCB(highScoreObj, index,) {
        return (
            <li key={index} className={getRankClass(index)}> 
                <span>{index + 1}</span>
                <span>{highScoreObj.difficulty}</span>
                <span>{highScoreObj.correctAnswers}/{highScoreObj.totalQuestions}</span>
                <span>{highScoreObj.score}</span>
            </li>
        );
    }

    function globalScoreCB(globalScoreObj, index,) {
        return (
            <li key={index} className={getRankClass(index)}>
                <span className="scoreboard-position">{index + 1}</span>
                <span className="scoreboard-position1">{globalScoreObj.username}</span>
                <span className="scoreboard-position2">{globalScoreObj.difficulty}</span>
                <span className="scoreboard-position3">{globalScoreObj.correctAnswers}/{globalScoreObj.totalQuestions || "---"}</span>
                <span className="scoreboard-position4">{globalScoreObj.score}</span>
            </li>
        )
    }

    function getRankClass(index) {
        if (index === 0) return "first";
        if (index === 1) return "second";
        if (index === 2) return "third";
        return "";
    }

    function getDifficultyClass(difficulty) {
        switch (difficulty.toLowerCase()) {
            case 'easy':
                return "easy-difficulty";
            case 'medium':
                return "medium-difficulty";
            case 'mixed':
                return "medium-difficulty";
            case 'hard':
                return "hard-difficulty";
        }
    }
};
