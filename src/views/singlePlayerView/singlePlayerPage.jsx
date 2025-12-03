import "/src/views/singlePlayerView/singlePlayer.css"

export function SinglePlayerPage(props) {

    function handleStartGameACB() {
        props.onStartGameACB();
        window.location.hash = "#/gamestart";
    }
    function handleCategoryChangeACB(event) {
        props.onCategoryChangeACB(event.target.value);
    }

    function handleAmountChangeACB(event) {
        props.onAmountChangeACB(event.target.value);
    }

    function handleDifficultyChangeACB(event) {
        props.onDifficultyChangeACB(event.target.value);
    }

    function handleQuitQuizACB() {
        props.onQuitQuizACB();
        window.location.hash = "#/";
    }
    
    return (
        <div className="single-player-container">
            {/* Topbar */}
            <h1 className="single-player-header">Single Player</h1>
            <div className="description-box">
                <p>Choose your quiz, number of questions, and difficulty level to start the game. Test your knowledge and aim for a high score!</p>
            </div>
            <div className="dropdown-container">
                <label>
                    Select Quiz:
                    <select className="dropdown" onChange={handleCategoryChangeACB}>
                        <option value="">--Mixed--</option>
                        {props.categories.map(function (category) {
                            return (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            );
                        })}
                    </select>
                </label>
                <label>
                    Selcet Number of Questions:
                    <select className="dropdown" onChange={handleAmountChangeACB}>
                        {generateOptions(props.maxNumber)}
                    </select>
                </label>
                <label>
                    Select Level:
                    <select className="dropdown" onChange={handleDifficultyChangeACB}>
                        <option value="">--Mixed--</option>
                        <option value="easy">Easy</option>
                        <option value="medium">Medium</option>
                        <option value="hard">Hard</option>
                    </select>
                </label>
            </div>
            <button className="start-game-button" onClick={handleStartGameACB}>
                START GAME
            </button>
            <button className="quit-quiz-button" onClick={handleQuitQuizACB}>Back to Menu</button>
            {/* Bottom Bar */}
            
        </div>
    );

    function generateOptions(maximumRequestedQuestions, step = 5) {
        const options = [];
        options.push(<option key="" value="">--Choose Number--</option>);
        for (let i = step; i <= maximumRequestedQuestions; i += step) {
            options.push(<option key={i} value={i}>{i}</option>);
        }
        return options;
    }
}
