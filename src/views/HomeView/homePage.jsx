import "/src/views/HomeView/home.css";

export function HomePage(props) {
    
    // ---- navigate to single player mode ----
    function handleSingleACB() {
        props.onSingleACB();
        window.location.hash = "#/singleplayer";
    }

    // maybe we can remove the multi player from homepage --Justin
    function handleMultiACB() {}

    // ------ easter egg ------
    function triggerConfettiACB() {
        props.onTriggerConfettiACB();
    }

    return (
        <div className="home-container">
            {/* Topbar */}
            <div className="quiz-royal-logo">
                <img src="/Quiz-Royal Logo.png" alt="Quiz Royal"></img>
            </div>

            <div>
                <button className="con-button" onClick={triggerConfettiACB}>con</button>
            </div>

            {/* Button Grid */}
            <div className="button-grid">

                <button className="image-button" onClick={handleSingleACB}>
                    <img className="image-button-img" src="/singleplayer1.png" alt="SinglePlayer"></img>
                </button>

                <button className="image-button" onClick={handleMultiACB}>
                    <img className="image-button-img2" src="/multiplayer1.png" alt="MultiPlayer"></img>
                </button>

            </div>

            {/* Bottom Bar */}
            
        </div>
    );
}
