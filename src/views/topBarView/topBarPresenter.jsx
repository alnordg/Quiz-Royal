import { observer } from "mobx-react-lite";
import { TopBarView } from "./topBarPage";
import { auth, authProvider } from "/src/firebaseModel.js";
import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import { changeVolume, stopSoundtrack, stopSoundtrack2, playSoundClick } from "/public/sound/soundObj";


const TopBarPresenter = observer(
    function TopBarRender(props) {
        // ------------ components for authentication ------------
        const [isLoggedIn, setIsLoggedIn] = useState(!!auth.currentUser);

        useEffect(() => {
            const unsubscribe = onAuthStateChanged(auth, (user) => {
                setIsLoggedIn(!!user);
            });
            return () => unsubscribe();
        }, []);

        // ---- change the volume of the music based on user action ----
        const handleVolumeChange = (event) => {
            const newVolume = event.target.value / 100;
            changeVolume(newVolume);
        };

        // ---------- handling of user log in/log out ----------
        function authenticationACB() {
            isLoggedIn ? signOut(auth) : signInWithPopup(auth, authProvider);
            playSoundClick();
            playSoundClick();
            //stopSoundtrack();
            //stopSoundtrack2();
        }

        // ---- quit the quiz (when clicking on the top left icon) ----
        function handleBackToHomeACB() {
            playSoundClick();
            playSoundClick();
            stopSoundtrack();
            stopSoundtrack2();
        }

        // ---- view leader board ----
        function handleViewLeaderboards(){
            playSoundClick();
            playSoundClick();
            stopSoundtrack();
            stopSoundtrack2();
        }

        return (
            <TopBarView
            logInAuthACB={authenticationACB}
            logInButtonText={isLoggedIn ? "Log Out" : "Log In"}
            onBackToHomeACB={handleBackToHomeACB}
            onVolumeChange={handleVolumeChange}
            onViewLeaderboards={handleViewLeaderboards}
        />
        );

    }
);

export { TopBarPresenter };
