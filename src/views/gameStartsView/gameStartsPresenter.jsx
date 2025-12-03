import { observer } from "mobx-react-lite";
import { GameStartsView } from "./gameStartsPage";
import React, { useState, useEffect } from "react";
import { redirectToHome } from "../../utils";

const GameStartsPresenter = observer(
    function GameStartsRender(props) {
        // ---- Redirect to homepage if user is not logged in ----
        redirectToHome(props.model.user, "/gamestart", props.model);

        // ---- components needed for counting down and start game ----
        const [count, setCount] = useState(3);
        const [isReady, setIsReady] = useState(true);
        const [hasStarted, setHasStarted] = useState(false);
        const [showBubble, setShowBubble] = useState(false);

        // ---- countdown and navigation to count view ----
        useEffect(() => {
            if (!isReady && count > 0) {
                const timer = setTimeout(() => {
                    setCount(count - 1);
                }, 1000);

                // ---- clear the timer ----
                return () => clearTimeout(timer);
            } else if (count === 0) {
                window.location.hash = "#/count";
            }
        }, [count, isReady]);

        // ---- setting components for view after countdown----
        useEffect(() => {
            if (isReady) {
                const timeout = setTimeout(() => {
                    setIsReady(false);
                    setHasStarted(true);
                    setShowBubble(true);
                }, 2000);

                // ------ clear timer ------
                return () => clearTimeout(timeout); 
            }
        }, [isReady]);

        function handleStartCountdown() {
            setIsReady(false); 
        }

        return (
            <GameStartsView
            isReady={isReady}
            hasStarted={hasStarted}
            showBubble={showBubble}
            count={count}
            onStartCountdown={handleStartCountdown}
            />
        );
    }
);

export { GameStartsPresenter };
