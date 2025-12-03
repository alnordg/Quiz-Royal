import "./refresh.css"

export function RefreshPage(props) {
    // ---- navigate to homepage is user do not want to resume current game ----
    function handleQuitQuizACB() {
        props.onQuitQuizACB();
        window.location.hash = "#/";
    }

    // ---- continue the game ----
    function handleResumeQuizACB() {
        props.onResumeQuizACB();
        window.location.hash = "#" + props.triggerLocation;
    }

    return(
        <div className="refresh-overlay">
            <div className="refresh-message-box">
                <h2>You have refreshed the page! Do you still wish to continue the quiz?</h2>
                <div className="refresh-buttons-container">
                    <button className="refresh-resume-btn" onClick={handleResumeQuizACB}>Resume Quiz</button>
                    <button className="refresh-quit-btn" onClick={handleQuitQuizACB}>Quit Quiz</button>
                </div>
            </div>
        </div>
    );
}
