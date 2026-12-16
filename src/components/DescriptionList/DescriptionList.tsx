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

const isEmpty = (value: React.ReactNode) => value === undefined || value === null || value === false || value === "";

export const DescriptionList: React.FunctionComponent<DescriptionListProps> = ({ items, emptyText = "–", labelWidth, className }) => (
    <dl
        className={["description-list", className ?? ""].filter(Boolean).join(" ")}
        style={labelWidth ? { "--description-list-label-width": labelWidth } as React.CSSProperties : undefined}
    >
        {items.map((item, index) => (
            <div className="description-list__row" key={index}>
                <dt className="description-list__label">{item.label}</dt>
                <dd className="description-list__value">
                    {isEmpty(item.value) ? <span className="description-list__empty">{emptyText}</span> : item.value}
                </dd>
            </div>
        ))}
    </dl>
);
