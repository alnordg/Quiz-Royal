import { HomePage } from "/src/views/HomeView/homePage.jsx";
import { observer } from "mobx-react-lite";
import confetti from "canvas-confetti";
import { playSoundtrack, playSoundClick, stopSoundtrack} from "/public/sound/soundObj";

const HomePagePresenter = observer(
    function HomePageRender(props) {

        // --- play the music when single player mode is selected ----
        function handleSingleACB() {
            playSoundClick();
            stopSoundtrack();
            playSoundtrack();
        } 

        // ------ easter egg ------
        function triggerConfettiACB() {
            confetti({
                particleCount: 500,
                spread: 1000,
                origin: { x: 0.5, y: 0.5 },
            });
            playSoundtrack();
        }

        return (
            <HomePage
            onSingleACB={handleSingleACB}
            onTriggerConfettiACB={triggerConfettiACB}
            />
        );

    }
);

export { HomePagePresenter };
