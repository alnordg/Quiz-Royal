import "./countdown.css";


export function CountdownView(props) {

    return (
        <div className="countdown-container" >
            {/* Question Box */}
            <div className="question-box">
                <h2 className="question-text">{props.question}</h2>
            </div>
            <div>
                <div className="bubble">{props.count > 0 ? props.count : "Go!"}</div>
            </div>
        </div>
        
    );
}
