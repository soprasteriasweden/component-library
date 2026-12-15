import * as React from "react";
import "../../assets/styles/TagList.style.scss";
export interface TagListItem {
    id: string | number;
    label: React.ReactNode;
}
export interface TagListProps {
    items: TagListItem[];
    /** Shown when there are no items. Default "–" */
    emptyText?: React.ReactNode;
    /** Accessible name of the list */
    ariaLabel?: string;
    className?: string;
}
export declare const TagList: React.FunctionComponent<TagListProps>;
