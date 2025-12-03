import { initializeApp } from "firebase/app";
import { getDatabase, ref, get, set, onValue} from "/src/firebase/firebaseFunctions.js";
import { getAuth, GoogleAuthProvider, onAuthStateChanged } from "firebase/auth";
import { firebaseConfig } from "./firebaseConfig";

// ---- Initialise firebase app, database, ref ----
const app= initializeApp(firebaseConfig);
const db= getDatabase(app);
const auth = getAuth(app);
const authProvider = new GoogleAuthProvider();
const PATH="projectGroup32-QuizRoyal/";

// ------- values of model we want to save -------
function modelToPersistence(model){
    return {
        questions: model.currentQuestions,
        questionIndex: model.currentQuestionIndex,
        timeleft: model.timeLeft,
        score: model.score,
        answerSelected: model.answerSelected,
        highscores: model.userHighscores,
        correctAnswers: model.numberOfCorrectAnswers,
        finalScore: model.finalScore,
    };
}

// ---------- values we want to read. If value is empty, it will be set to a default value ----------
function persistenceToModel(dataFromCloud, model){
    model.setCurrentQuestions(dataFromCloud ? (dataFromCloud.questions ? dataFromCloud.questions : {}) : {});
    model.setCurrentQuestionIndex(dataFromCloud ? dataFromCloud.questionIndex : 0);
    model.setTimeLeft(dataFromCloud ? dataFromCloud.timeleft : 12);
    model.setScore(dataFromCloud ? dataFromCloud.score : 0);
    model.setAnswerSelected(dataFromCloud ? dataFromCloud.answerSelected : false);
    model.setHighscores(dataFromCloud ? dataFromCloud.highscores : {});
    model.setCorrectAnswers(dataFromCloud ? dataFromCloud.correctAnswers : 0);
    model.setFinalScore(dataFromCloud ? dataFromCloud.finalScore : 0);
}

// ---- values of learderboard model we want to save ----
function globalModelToPersistence(globalModel){
    return{
        globalHighscores:globalModel.globalLeaderBoard,
    };
}

// ----- values we want to read. If value is empty, it will be set to a default value -----
function persistenceToGlobalModel(dataFromCloud, globalModel){
    globalModel.setGlobalLeaderboard(dataFromCloud ? dataFromCloud.globalHighscores : {});
}

// ---- save to firebase based on method parameters ----
function saveToFirebase(model, method, isGlobal){
    if (model.user || isGlobal){
        if (model.ready) {
            set(ref(db, getPath(model, isGlobal)), method(model));
        }
    }
}

// ---- read from firebase based on method parameters ----
function readFromFirebase(model, method, isGlobal){
    if (model.user || isGlobal){
        model.ready = false;
        return get(ref(db, getPath(model, isGlobal)))
            .then(snapshot => method(snapshot.val(), model))
            .then(() => {
                model.ready = true;
                model.fetchedFromDB = true;
            });
        }
    else {
        model.setHighscores({});
        model.ready = true;
    }
}

// ---- connect to firebase, save to firebase when values in watchFunction is changed ----
function connectToFirebase(model, watchFunction, globalModel){
    onAuthStateChanged(auth, handleLogInLogOutACB);
    readFromFirebase(globalModel, persistenceToGlobalModel, true);
    watchFunction(
        () => [
            model.currentQuestions?.questions, 
            model.currentQuestions?.category, 
            model.currentQuestions?.difficulty, 
            model.currentQuestionIndex, 
            model.answerSelected, 
            model.score,
            model.timeLeft,
            model.numberOfCorrectAnswers,
            model.isEndGame,
        ],
        () => saveToFirebase(model, modelToPersistence, false)
    );
    watchFunction(
        () => [
            globalModel.isEndGame,
        ],
        () => saveToFirebase(globalModel, globalModelToPersistence, true)
    );

    // ---- handle authentication ----
    function handleLogInLogOutACB(){
        model.setUser(auth.currentUser);
        model.ready = false;
        readFromFirebase(model, persistenceToModel, false);
        readFromFirebase(globalModel, persistenceToGlobalModel, true);
    }

    onValue(ref(db, (PATH + "Global-Leaderboard")), readGlobalACB);

    function readGlobalACB(){
        if(globalModel.ready) readFromFirebase(globalModel, persistenceToGlobalModel, true);
    }
}

// ---- get path when saving to firebase based on method parameter ----
function getPath(model, isGlobal){
    if(isGlobal) return PATH + "Global-Leaderboard";
    return PATH +"Users/"+ model.user.uid;
}

export { connectToFirebase, modelToPersistence, persistenceToModel, saveToFirebase, readFromFirebase, auth, authProvider }