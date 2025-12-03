import { getQuestions } from "./quizQuestionsFetch";
import { resolvePromise } from "./reslovePromise";

const model = {
    categoryIdMap: [
        {
            "id": 9,
            "name": "General Knowledge",
            easy:50,
            "medium":50,
            hard:50,
        },
        {
            "id": 10,
            "name": "Entertainment: Books",
            easy:20,
            medium:40,
            hard:25,
        },
        {
            "id": 11,
            "name": "Entertainment: Film",
            easy:50,
            medium:50,
            hard:40,
        },
        {
            "id": 12,
            "name": "Entertainment: Music",
            easy:50,
            medium:50,
            hard:50,
        },
        {
            "id": 14,
            "name": "Entertainment: Television",
            easy:50,
            medium:50,
            hard:25,
        },
        {
            "id": 15,
            "name": "Entertainment: Video Games",
            easy:50,
            medium:50,
            hard:50,
        },
        {
            "id": 17,
            "name": "Science & Nature",
            easy:50,
            medium:50,
            hard:50,
        },
        {
            "id": 18,
            "name": "Science: Computers",
            easy:30,
            medium:50,
            hard:30,
        },
        {
            "id": 21,
            "name": "Sports",
            easy:40,
            medium:50,
            hard:20,
        },
        {
            "id": 22,
            "name": "Geography",
            easy:50,
            medium:50,
            hard:50,
        },
        {
            "id": 23,
            "name": "History",
            easy:50,
            medium:50,
            hard:50,
        },
        {
            "id": 28,
            "name": "Vehicles",
            easy:15,
            medium:20,
            hard:15,
        },
        {
            "id": 29,
            "name": "Entertainment: Comics",
            easy:10,
            medium:30,
            hard:15,
        },
        {
            "id": 31,
            "name": "Entertainment: Japanese Anime & Manga",
            easy:45,
            medium:50,
            hard:35,
        },
        {
            "id": 32,
            "name": "Entertainment: Cartoon & Animations",
            easy:25,
            medium:30,
            hard:15,
        }
        ],
        queryParams: {},
        currentQuestions: {},
        currentQuestionIndex: 0,
        score: 0,
        timeLeft: 0,
        finalScore: 0,
        queryResultPromiseState: {},
        answerSelected: false,
        ready: false,
        fetchedFromDB: false,
        user: {},
        userHighscores:{},
        numberOfCorrectAnswers:0,
        isEndGame: false,
        triggerPage:"",

        // ---- begin setter functions ----
        setTriggerPage(page){
            this.triggerPage = page;
        },
        
        setTimeLeft(number){
            this.timeLeft = number;
        },

        setUser(authUser){
            this.user = authUser;
        },

        setCurrentQuestions(obj){
            this.currentQuestions = obj;
        },
        
        setFetchedFromDB(b){
            this.fetchedFromDB = b;
        },
        
        setAnswerSelected(b){
            this.answerSelected = b;
        },
        
        setCorrectAnswers(number){
            this.numberOfCorrectAnswers = number;
        },
        
        setCurrentQuestionIndex(index){
            this.currentQuestionIndex = index;
        },
        
        setModelReady(){
            model.ready = true;
        },
        
        setScore(score){
            this.score = score;
        },

        setFinalScore(score){
            this.finalScore = score;
        },
        
        setHighscores(highscoreObj){
            this.userHighscores = highscoreObj;
        },
        
        setAmount(amount){
            this.queryParams.amount = amount;
        },
        
        setDifficulty(difficulty){
            this.queryParams.difficulty = difficulty;
        },
        
        setCategory(category){
            this.queryParams.category = category;
        },
        // ---- end setter functions ----
        
        // ---- get quiz type for quiz summary ----
        getQuizType(paramsCategoryId){
            if (!paramsCategoryId) return "Mixed";
            for (const categoryObj of this.categoryIdMap) {
                if (categoryObj.id ==paramsCategoryId) {
                    return categoryObj.name;
                }
            }
        },

        // ---- increase current question index by 1----
        incrementQuestionIndex(){
            this.currentQuestionIndex++;
        },

        // ---- get amount of remaining questions for ingame view ----
        remainingQuestions(currentIndex){
            if (this.currentQuestions.questions != null) return this.currentQuestions.questions.length - (currentIndex);
        },

        // ---- increase the score ----
        incrementScore(questionPoints){
            this.score = this.score + parseInt(questionPoints, 10);
        },

        // ---- update the score after user choose an answer ----
        updateScore(answer, questionIndex, timeLeft){
            if (answer == this.currentQuestions.questions[questionIndex].crAnswer){
                this.incrementScore((350 + 650 * (timeLeft / 12)).toFixed(0));
                this.numberOfCorrectAnswers++;
            } 
        },

        // ---- calculate the final score ----
        calculateFinalScore(difficulty){
            if (difficulty == "hard") this.score = this.score * 2;
            if (difficulty == "medium") this.score = this.score * 1.5;
            if (difficulty == "Mixed") this.score = this.score * 1.5;
            this.finalScore = this.score/this.currentQuestions.questions.length;
        },

        // ---- get the point multiplier for quiz summary ----
        getGameMultiplier(difficulty){
            if (difficulty == "hard") return "2.0";
            if (difficulty == "medium") return "1.5";
            if (difficulty == "Mixed") return "1.5";
            if (difficulty == "easy") return "1.0";
        },

        // ---- update user highscore for endgame using push, sort and slice ----
        updateHighscores(inputCategory, score, difficulty, totalQ, crAnswers){
            if (!this.userHighscores[inputCategory]) {
                this.userHighscores[inputCategory] = { topScores: [
                {score:0, difficulty:"---", totalQuestions:"---", correctAnswers:"---"},
                {score:0, difficulty:"---", totalQuestions:"---", correctAnswers:"---"},
                {score:0, difficulty:"---", totalQuestions:"---", correctAnswers:"---"},
                {score:0, difficulty:"---", totalQuestions:"---", correctAnswers:"---"},
                {score:0, difficulty:"---", totalQuestions:"---", correctAnswers:"---"},
                ]};
            }
            this.userHighscores[inputCategory].topScores.push({score:score, difficulty:difficulty, totalQuestions:totalQ, correctAnswers:crAnswers});
            this.userHighscores[inputCategory].topScores.sort((a, b) => b.score - a.score);
            this.userHighscores[inputCategory].topScores = this.userHighscores[inputCategory].topScores.slice(0, 5);
        },
    
        // ---- make the api call and update the model when starting the game ----
        startGame(params){
            this.isEndGame = false;
            this.fetchedFromDB = false;
            this.timeLeft = 12;
            resolvePromise(getQuestions(params || this.queryParams), this.queryResultPromiseState, this.currentQuestions);
        },

        // ---- update the model when a game has ended ----
        endGame(){
            this.currentQuestionIndex = 0;
            this.answerSelected = false;
            this.isEndGame = true;
        },
    };

    export {model};