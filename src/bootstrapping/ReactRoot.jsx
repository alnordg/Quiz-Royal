import { observer } from "mobx-react-lite";
import { RouterProvider, createHashRouter } from "react-router-dom"; 
import { SinglePlayerPresenter } from "../views/singlePlayerView/singlePlayerPresenter";
import { HomePagePresenter } from "/src/views/HomeView/homePresenter.jsx"; 
import { InGamePresenter } from "../views/singlePlayerInGameView/singlePlayerInGamePresenter";
import { CountdownPresenter } from "../views/countdownView/countdownPresenter";
import { FinalScorePagePresenter } from "../views/finalScoreView/finalScorePresenter";
import { GameStartsPresenter } from "../views/gameStartsView/gameStartsPresenter";
import { BottomBarPresenter } from "../views/bottomBarView/bottomBarPresenter";
import { TopBarPresenter } from "../views/topBarView/topBarPresenter";
import { LeaderboardPagePresenter } from "../views/leaderboardView/leaderboardPresenter";
import { RefreshPagePresenter } from "../views/refreshView/refreshPresenter";


const ReactRoot = observer(
    function ReactRoot(props) {
        // -------------------- show loading gif if models are not ready -----------------------
        if (!props.model.ready || props.model.user === undefined || !props.globalModel.ready) {
            return <img className="loading-gif" src="https://i.gifer.com/WMDx.gif" alt="loading"></img>;
        }
        // ------------------------- else render the page normally -----------------------------
        return (
            <div>
                <div>
                    <BottomBarPresenter/>
                </div>
                <div>
                    <TopBarPresenter model = {props.model}/>
                </div>
                <div>
                    <RouterProvider router={makeRouter(props.model, props.globalModel)}/>
                </div>
            </div>
        );
    },
);
// -------------------------- Router for different views --------------------------
function makeRouter(propsModel, propsGlobalModel) {
    return createHashRouter([
        {
            path: "/", 
            element: <HomePagePresenter model = {propsModel}/>,
        },
        {
            path: "/singleplayer", 
            element: <SinglePlayerPresenter model = {propsModel} globalModel = {propsGlobalModel}/>,
        },
        {
            path: "/ingame", 
            element: <InGamePresenter model = {propsModel} globalModel = {propsGlobalModel}/>,
        },
        {
            path: "/count", 
            element: <CountdownPresenter  model = {propsModel}/>,
        },
        {
            path: "/finalscorepage", 
            element: <FinalScorePagePresenter model = {propsModel} globalModel = {propsGlobalModel}/>,
        },
        {
            path: "/gamestart", 
            element: <GameStartsPresenter model = {propsModel}/>,
        },
        {
            path: "/leaderboardpage", 
            element: <LeaderboardPagePresenter model = {propsModel} globalModel = {propsGlobalModel}/>,
        },
        {
            path: "/refresh",
            element: <RefreshPagePresenter model = {propsModel}/>
        },
    ]);
}

export { ReactRoot, makeRouter };


