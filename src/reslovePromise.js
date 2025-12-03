export function resolvePromise(prmise, promiseState, questionsArray){
    promiseState.promise= prmise;
    promiseState.data= null;
    promiseState.error= null;
    questionsArray.questions = null;
    questionsArray.category = null;
    questionsArray.difficulty = null;
  
    function promiseSuccessACB(result){
        if (promiseState.promise === prmise){  
            promiseState.data = result;
            questionsArray.questions = result.questions;
            questionsArray.category = result.category;
            questionsArray.difficulty = result.difficulty;
        }
    }

    function promiseFailureACB(error){
        if (promiseState.promise === prmise){   
            promiseState.error = error;
        }
    }
    if (prmise) prmise.then(promiseSuccessACB).catch(promiseFailureACB);
}