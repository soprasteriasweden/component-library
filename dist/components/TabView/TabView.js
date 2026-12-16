import * as React from "react";
import "../../assets/styles/TabView.style.scss";
export const TabView = ({ tabs, activeTabId, defaultActiveTabId, onTabChange, ariaLabel, invalidLabel = "Innehåller fel", keepMounted = true, className, }) => {
    var _a;
    const baseId = React.useId();
    const [internalActiveTabId, setInternalActiveTabId] = React.useState(defaultActiveTabId);
    const tabRefs = React.useRef({});
    const requestedTabId = activeTabId !== null && activeTabId !== void 0 ? activeTabId : internalActiveTabId;
    const enabledTabs = tabs.filter(tab => !tab.disabled);
    // Falls back to the first enabled tab when the requested tab is missing, for example after the tabs have changed.
    const currentTabId = enabledTabs.some(tab => tab.id === requestedTabId) ? requestedTabId : (_a = enabledTabs[0]) === null || _a === void 0 ? void 0 : _a.id;
    const selectTab = (tabId) => {
        setInternalActiveTabId(tabId);
        onTabChange === null || onTabChange === void 0 ? void 0 : onTabChange(tabId);
    };
    const handleKeyDown = (event) => {
        var _a;
        const currentIndex = enabledTabs.findIndex(tab => tab.id === currentTabId);
        const lastIndex = enabledTabs.length - 1;
        const targetIndex = {
            ArrowRight: currentIndex === lastIndex ? 0 : currentIndex + 1,
            ArrowLeft: currentIndex <= 0 ? lastIndex : currentIndex - 1,
            Home: 0,
            End: lastIndex,
        }[event.key];
        if (targetIndex === undefined || enabledTabs.length === 0) {
            return;
        }
        event.preventDefault();
        const targetTab = enabledTabs[targetIndex];
        selectTab(targetTab.id);
        (_a = tabRefs.current[targetTab.id]) === null || _a === void 0 ? void 0 : _a.focus();
    };
    const getTabDomId = (tabId) => `${baseId}-tab-${tabId}`;
    const getPanelDomId = (tabId) => `${baseId}-panel-${tabId}`;
    return (React.createElement("div", { className: ["tab-view", className !== null && className !== void 0 ? className : ""].filter(Boolean).join(" ") },
        React.createElement("div", { className: "nav nav-tabs tab-view__list", role: "tablist", "aria-label": ariaLabel, onKeyDown: handleKeyDown }, tabs.map(tab => {
            const isActive = tab.id === currentTabId;
            return (React.createElement("button", { key: tab.id, ref: element => { tabRefs.current[tab.id] = element; }, type: "button", role: "tab", id: getTabDomId(tab.id), "aria-selected": isActive, "aria-controls": getPanelDomId(tab.id), tabIndex: isActive ? 0 : -1, disabled: tab.disabled, className: ["nav-link", "tab-view__tab", isActive ? "active" : "", tab.invalid ? "tab-view__tab--invalid" : ""].filter(Boolean).join(" "), onClick: () => selectTab(tab.id) },
                tab.label,
                tab.badge !== undefined && React.createElement("span", { className: "tab-view__badge" }, tab.badge),
                tab.invalid && (React.createElement(React.Fragment, null,
                    React.createElement("span", { className: "tab-view__invalid-mark", "aria-hidden": "true" }, "!"),
                    React.createElement("span", { className: "visually-hidden" }, invalidLabel)))));
        })),
        tabs.map(tab => {
            const isActive = tab.id === currentTabId;
            if (!isActive && !keepMounted) {
                return null;
            }
            return (React.createElement("div", { key: tab.id, role: "tabpanel", id: getPanelDomId(tab.id), "aria-labelledby": getTabDomId(tab.id), hidden: !isActive, className: "tab-view__panel" }, tab.content));
        })));
};
