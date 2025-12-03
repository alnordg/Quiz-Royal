import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export function redirectToHome(user, triggerPage, model) {
    const nav = useNavigate();
    const isPageRefresh = !window.performance || performance.navigation.type === performance.navigation.TYPE_RELOAD;

    // ------ when refreshing the page, redirect to homepage if user is not logged in ------
    useEffect(() => {
        if (isPageRefresh && !user) {
            nav("/");
        }
        if (isPageRefresh && user && (triggerPage == "/ingame" || triggerPage == "/gamestart" || triggerPage == "/count")){
            model.setTriggerPage(triggerPage);
            nav("/refresh");
        }
    }, [isPageRefresh, user, nav, triggerPage, model]);
    
    return isPageRefresh;
}