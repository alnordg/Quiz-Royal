import { observer } from "mobx-react-lite";
import { CountdownView } from "./countdownPage";
import { playSoundtrack2, stopSoundtrack } from "/public/sound/soundObj";
import React, { useState, useEffect } from "react";
import { redirectToHome } from "../../utils";

const CountdownPresenter = observer(
    function CountdownRender(props) {
        // ----- Redirect to homepage if user is not logged in -----
        if(redirectToHome(props.model.user, "/count", props.model)){
            return null;
        }
        // ------------------------- Set the current question -----------------------------------
        const currentQuestionData = (props.model.queryResultPromiseState.data || props.model.fetchedFromDB) && 
        props.model.currentQuestions.questions[props.model.currentQuestionIndex];
        // ------------------------------- Error handling -------------------------------
        const questionText = currentQuestionData ? currentQuestionData.question : "Loading...";
        
        const [count, setCount] = useState(5);
        useEffect(
            function startCountdown() {
                // ---- start the music when beginning to count ----
                if (count === 5) {
                    stopSoundtrack();
                    playSoundtrack2();
                }

                // ---- navigate to ingame view after counting down to 0 ----
                if (count === 0) {
                    window.location.hash = "#/ingame"; 
                    return; 
                }

                // ---------- the actual count down ----------
                const timer = setTimeout(function decreaseCount() {
                    setCount(count - 1);
                }, 1000);
                
                // ---- reset timer ----
                return function cleanup() {
                    clearTimeout(timer);
                };
            },
            [count]
        );

        return (
            <CountdownView 
                question={questionText} 
                count={count} 
            />
        );
    }
);

export { CountdownPresenter };


