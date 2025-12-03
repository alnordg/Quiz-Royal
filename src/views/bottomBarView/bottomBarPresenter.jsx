import { observer } from "mobx-react-lite";
import { BottomBarView } from "./bottomBarPage";

const BottomBarPresenter = observer(function BottomBarRender(props) {
    return (
        <BottomBarView />
    );
});

export { BottomBarPresenter };


