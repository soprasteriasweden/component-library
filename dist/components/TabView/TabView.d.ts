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
export declare const TabView: React.FunctionComponent<TabViewProps>;
