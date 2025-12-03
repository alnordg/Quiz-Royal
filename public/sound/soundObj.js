const audio = new Audio("/sound/Project_soundtrack_DH.mp3");
const audio2 = new Audio("/sound/zapsplat_multimedia_game_quiz_musical_counting_timer_tense_bright_20s_003_91990.mp3");
const audioClick = new Audio("/sound/mixkit-fast-double-click-on-mouse-275.wav");

let volume = 0.5; // Default volume

export function changeVolume(newVolume) {
    volume = newVolume;

    // Update volume for all globally defined audio instances
    audio.volume = volume;
    audio2.volume = volume;
    audioClick.volume = volume;
}

export function muteVolume(){
    audio.muted = true;
    audio2.muted = true;
}

export function unmuteVolume(){
    audio.muted = false;
    audio2.muted = false;
}
// Function to play soundtrack
export function playSoundtrack() {
    audio.play();
}

export function stopSoundtrack() {
    audio.pause();
    audio.currentTime = 0;
}

export function playSoundClick() {
    audioClick.play();
}

export function playSoundtrack2() {
    audio2.play();
}

export function stopSoundtrack2() {
    audio2.pause();
    audio2.currentTime = 0;
}

// Function to get the current volume
export function getVolume() {
    return volume;
}


