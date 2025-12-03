import "/src/views/LeaderboardView/leaderboard.css";

export function LeaderboardPage(props) {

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
        if (index === 0) return "first-page";
        if (index === 1) return "second-page";
        if (index === 2) return "third-page";
        return "rest-page";
    }

    function handleCategoryChangeACB(event) {
        props.onCategoryChangeACB(event.target.value);
    }

    function handleQuitQuizACB() {
        props.onQuitQuizACB();
        window.location.hash = "#/";
    }

    return (
        <div className="">
        <div className="leader-container">
            <label>
                <span className="h2-quiz-page">Select Quiz:</span>
                <select className="dropdown-global" onChange={handleCategoryChangeACB}>
                    <option value="Mixed">Mixed</option>
                    {props.categories.map(function (category) {
                        return (
                            <option key={category.id} value={category.name}>
                                {category.name}
                            </option>
                        );
                    })}
                </select>
            </label>

            <div className="global-leaderboard-page">
                <h2 className="h2-margin">
                    <span className="h2-page">Global Leaderboard:</span>
                    <span className="h2-type-page"> {props.quizType}</span>
                </h2>
                <li className="h31-global-page">
                    <span className="scoreboard-position">rank</span>
                    <span className="scoreboard-position1">Username</span>
                    <span className="scoreboard-position2">Difficulty</span>
                    <span className="scoreboard-position3">Total</span>
                    <span className="scoreboard-position4">score</span>
                </li>
                <div className="global-page">
                    <ul>
                        {props.globalScoreArray.map(globalScoreCB)}
                    </ul>
                </div>
            </div>
        </div>
        <button className="quit-quiz-button" onClick={handleQuitQuizACB}>Back to Menu</button>
        </div>
    );
}