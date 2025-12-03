const leaderBoardModel = {
    globalLeaderBoard: {},
    ready: false,
    isEndGame: false,
    emptyLeaderBoard: [
        {score:0, difficulty:"---", totalQuestions:"---", correctAnswers:"---", username:"---"},
        {score:0, difficulty:"---", totalQuestions:"---", correctAnswers:"---", username:"---"},
        {score:0, difficulty:"---", totalQuestions:"---", correctAnswers:"---", username:"---"},
        {score:0, difficulty:"---", totalQuestions:"---", correctAnswers:"---", username:"---"},
        {score:0, difficulty:"---", totalQuestions:"---", correctAnswers:"---", username:"---"},
        {score:0, difficulty:"---", totalQuestions:"---", correctAnswers:"---", username:"---"},
        {score:0, difficulty:"---", totalQuestions:"---", correctAnswers:"---", username:"---"},
        {score:0, difficulty:"---", totalQuestions:"---", correctAnswers:"---", username:"---"},
        {score:0, difficulty:"---", totalQuestions:"---", correctAnswers:"---", username:"---"},
        {score:0, difficulty:"---", totalQuestions:"---", correctAnswers:"---", username:"---"},
      ],

    // ---- begin setter functions ----
    setEndGame(b){
        this.isEndGame = b;
    },

    setGlobalModelReady(){
        model.ready = true;
    },

    setGlobalLeaderboard(obj){
        this.globalLeaderBoard = obj;
    },
    // ---- end setter functions ----

    // ---- update the global leaderboard with push, sort and slice ----
    updateGlobalLeaderboard(inputCategory, score, difficulty, totalQ, crAnswers, username){
        if (!this.globalLeaderBoard[inputCategory]) {
            this.globalLeaderBoard[inputCategory] = { topScores: this.emptyLeaderBoard};
          }
          this.globalLeaderBoard[inputCategory].topScores.push({score:score, difficulty:difficulty, totalQuestions:totalQ, correctAnswers:crAnswers, username:username});
          this.globalLeaderBoard[inputCategory].topScores.sort((a, b) => b.score - a.score);
          this.globalLeaderBoard[inputCategory].topScores = this.globalLeaderBoard[inputCategory].topScores.slice(0, 10);
          this.setEndGame(true);
    },
};

export {leaderBoardModel};