let mixedC;
let mixedD;

// ---- the actual api caller ----
export function getQuestions(searchParams){
    mixedC = false;
    mixedD = false;
    const url = createURL(searchParams);
    return (
        fetch(url).then(gotResponseACB).then(formattedDataACB)
    );
}

// ------------- begin helper functions for getQuestions --------------

// ---- create the url for the api call ----
function createURL(searchParams){
    const questionQueryURL = "https://opentdb.com/api.php?amount="+(searchParams.amount||10)+categoryQuery(searchParams.category)+difficultyQuery(searchParams.difficulty)+"&type=multiple";
    return questionQueryURL;
}

// ---- getting category and difficulty from user and convert it to the url format the api is requiring ----
function categoryQuery(category){
    if(category) return "&category=" + category;
    mixedC = true;
    return "";
}

function difficultyQuery(difficulty){
    if (difficulty) return "&difficulty=" + difficulty;
    mixedD = true;
    return "";
}

// ---- error handler for response not ok ----
function gotResponseACB(resp){
    if (!resp.ok){
        throw new Error("response was not 200");
    }
    const toReturn = resp.json();
    return toReturn;
}

// ---- parsing the response from the api call
function formattedDataACB(jsonObj){
    const questionsArray = jsonObj.results;
    const specificDataArray = questionsArray.map(questionDataCB);
    const quizObj = {
        questions: specificDataArray, 
        category: mixedC ? "Mixed" : parseCategory(decodeHTML(questionsArray[0].category)),
        difficulty: mixedD ? "Mixed" : questionsArray[0].difficulty,
    };  
    return quizObj;
}

// ---- get an object containing correctly decoded questions ----
function questionDataCB(qt){
    const returnObj = {
        question: decodeHTML(qt.question),
        crAnswer: decodeHTML(qt.correct_answer),
        allAnswers: randomAnswerOrder([...qt.incorrect_answers, qt.correct_answer]).map(decodeCB)
    };
    return returnObj;
}

//Copied Fisher-Yates shuffle algorithm
function randomAnswerOrder(array){
    const shuffled = [...array]; // Create a copy to avoid mutating the original array
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1)); // Pick a random index
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]; // Swap elements
    }
    return shuffled;
}

// ---- get decode version of a string ----
function decodeCB(string){
    return decodeHTML(string);
}

// ---- decoder ----
const decodeHTML = (html) => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    return doc.documentElement.textContent;
};

// ---- remove ":" from the category ----
export function parseCategory(categoryString){
    return categoryString.replace(/[:& ]/g, "");
}
// ------------- end helper functions for getQuestions --------------