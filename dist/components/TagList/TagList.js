import * as React from "react";
import "../../assets/styles/TagList.style.scss";
export const TagList = ({ items, emptyText = "–", ariaLabel, className }) => {
    if (items.length === 0) {
        return React.createElement("span", { className: "tag-list__empty" }, emptyText);
    }
    return (React.createElement("ul", { className: ["tag-list", className !== null && className !== void 0 ? className : ""].filter(Boolean).join(" "), "aria-label": ariaLabel }, items.map(item => (React.createElement("li", { className: "tag-list__item", key: item.id }, item.label)))));
};
