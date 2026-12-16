import * as React from "react";
import "../../assets/styles/TabView.style.scss";

export interface TabViewItem {
    id: string;
    label: React.ReactNode;
    content: React.ReactNode;
    disabled?: boolean;
    /** Small count or text shown after the label */
    badge?: React.ReactNode;
    /** Marks the tab as containing a problem, for example a validation error in its content */
    invalid?: boolean;
}

export interface TabViewProps {
    tabs: TabViewItem[];
    /** Makes the active tab controlled. Use together with `onTabChange` */
    activeTabId?: string;
    /** The tab that is active at first when the tab view is not controlled. Defaults to the first enabled tab */
    defaultActiveTabId?: string;
    onTabChange?: (tabId: string) => void;
    /** Accessible name of the tab list */
    ariaLabel?: string;
    /** Hidden text read out for tabs marked as `invalid`. Default "Innehåller fel" */
    invalidLabel?: string;
    /** Keeps inactive panels in the DOM (hidden) so form fields keep their values and stay registered. Default true */
    keepMounted?: boolean;
    className?: string;
}

export const TabView: React.FunctionComponent<TabViewProps> = ({
    tabs,
    activeTabId,
    defaultActiveTabId,
    onTabChange,
    ariaLabel,
    invalidLabel = "Innehåller fel",
    keepMounted = true,
    className,
}) => {
    const baseId = React.useId();
    const [internalActiveTabId, setInternalActiveTabId] = React.useState<string | undefined>(defaultActiveTabId);
    const tabRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});

    const requestedTabId = activeTabId ?? internalActiveTabId;
    const enabledTabs = tabs.filter(tab => !tab.disabled);
    // Falls back to the first enabled tab when the requested tab is missing, for example after the tabs have changed.
    const currentTabId = enabledTabs.some(tab => tab.id === requestedTabId) ? requestedTabId : enabledTabs[0]?.id;

    const selectTab = (tabId: string) => {
        setInternalActiveTabId(tabId);
        onTabChange?.(tabId);
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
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
        tabRefs.current[targetTab.id]?.focus();
    };

    const getTabDomId = (tabId: string) => `${baseId}-tab-${tabId}`;
    const getPanelDomId = (tabId: string) => `${baseId}-panel-${tabId}`;

    return (
        <div className={["tab-view", className ?? ""].filter(Boolean).join(" ")}>
            <div className="nav nav-tabs tab-view__list" role="tablist" aria-label={ariaLabel} onKeyDown={handleKeyDown}>
                {tabs.map(tab => {
                    const isActive = tab.id === currentTabId;

                    return (
                        <button
                            key={tab.id}
                            ref={element => { tabRefs.current[tab.id] = element; }}
                            type="button"
                            role="tab"
                            id={getTabDomId(tab.id)}
                            aria-selected={isActive}
                            aria-controls={getPanelDomId(tab.id)}
                            tabIndex={isActive ? 0 : -1}
                            disabled={tab.disabled}
                            className={["nav-link", "tab-view__tab", isActive ? "active" : "", tab.invalid ? "tab-view__tab--invalid" : ""].filter(Boolean).join(" ")}
                            onClick={() => selectTab(tab.id)}
                        >
                            {tab.label}
                            {tab.badge !== undefined && <span className="tab-view__badge">{tab.badge}</span>}
                            {tab.invalid && (
                                <>
                                    <span className="tab-view__invalid-mark" aria-hidden="true">!</span>
                                    <span className="visually-hidden">{invalidLabel}</span>
                                </>
                            )}
                        </button>
                    );
                })}
            </div>
            {tabs.map(tab => {
                const isActive = tab.id === currentTabId;

                if (!isActive && !keepMounted) {
                    return null;
                }

                return (
                    <div
                        key={tab.id}
                        role="tabpanel"
                        id={getPanelDomId(tab.id)}
                        aria-labelledby={getTabDomId(tab.id)}
                        hidden={!isActive}
                        className="tab-view__panel"
                    >
                        {tab.content}
                    </div>
                );
            })}
        </div>
    );
};
