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

export const TagList: React.FunctionComponent<TagListProps> = ({ items, emptyText = "–", ariaLabel, className }) => {
    if (items.length === 0) {
        return <span className="tag-list__empty">{emptyText}</span>;
    }

    return (
        <ul className={["tag-list", className ?? ""].filter(Boolean).join(" ")} aria-label={ariaLabel}>
            {items.map(item => (
                <li className="tag-list__item" key={item.id}>{item.label}</li>
            ))}
        </ul>
    );
};
