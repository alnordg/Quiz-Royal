import "./gameStarts.css";

export function GameStartsView(props) {
    
    return (
        <div className="countdown-container">
            {/* Question Box */}
            <div className={`fade-in ${props.hasStarted ? 'started' : ''}`}>
                <h1 className="question-text1">
                    {props.isReady ? "Ready?" : "Game Starts in"}
                </h1>
            </div>
            <div>
                {/* Conditionally render the bubble only after "Ready?" */}
                {props.showBubble && (
                    <div className="bubble">
                        {props.count > 0 ? props.count : "Go!"}
                    </div>
                )}
            </div>
        </div>
    );
}
