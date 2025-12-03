import { observer } from "mobx-react-lite";
import { RefreshPage } from "./refreshPage";
import { stopSoundtrack, playSoundClick, playSoundtrack2, playSoundtrack } from "/public/sound/soundObj";

const RefreshPagePresenter = observer(
    function RefreshRender(props) {

        // ---- quit the quiz ----
        function handleQuitQuizACB() {
            playSoundClick();
            stopSoundtrack();
        }

        // ---- continue the quiz, play music for ingame ----
        function handleResumeQuizACB() {
            playSoundClick();
            stopSoundtrack();
            if (props.model.triggerPage == "/gamestart") playSoundtrack();
            if (props.model.triggerPage == "/ingame") playSoundtrack2();
        }

        return (
            <RefreshPage
            onQuitQuizACB={handleQuitQuizACB}
            onResumeQuizACB={handleResumeQuizACB}
            triggerLocation={props.model.triggerPage}
            />
        );
    }
);

export { RefreshPagePresenter };