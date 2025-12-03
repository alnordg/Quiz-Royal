import "/src/firebaseModel.js"; 
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { ReactRoot } from "/src/bootstrapping/ReactRoot.jsx";

window.React = { createElement: createElement }; 

import { observable, configure, reaction } from "mobx";
configure({ enforceActions: "never" }); 

// (1) ------------ Retrieve the application state (model) ----------
import { model } from "/src/model.js";
import { leaderBoardModel } from "/src/globalLeaderboardModel.js"
import { connectToFirebase } from "../firebaseModel.js";
const reactiveModel = observable(model);
const reactiveGlobalModel = observable(leaderBoardModel);

// (2) ---------- Display (mount) the root component in the browser page ---------
createRoot(document.getElementById("root"))
    .render(<ReactRoot model={reactiveModel} globalModel={reactiveGlobalModel}/>);

connectToFirebase(reactiveModel, reaction, reactiveGlobalModel);

// ------ For debug purposes, do not use this in production! ----------
window.myModel = reactiveModel; // Make the model available in the console
window.myGlobalModel = reactiveGlobalModel;