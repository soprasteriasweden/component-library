import * as React from "react";
import "../../assets/styles/DescriptionList.style.scss";
export interface DescriptionListItem {
    label: React.ReactNode;
    value?: React.ReactNode;
}
export interface DescriptionListProps {
    items: DescriptionListItem[];
    /** Shown when an item has no value. Default "–" */
    emptyText?: React.ReactNode;
    /** Width of the label column, for example "12rem". Default 14rem */
    labelWidth?: string;
    className?: string;
}
export declare const DescriptionList: React.FunctionComponent<DescriptionListProps>;
