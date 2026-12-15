import * as React from "react";
import "../../assets/styles/DescriptionList.style.scss";
const isEmpty = (value) => value === undefined || value === null || value === false || value === "";
export const DescriptionList = ({ items, emptyText = "–", labelWidth, className }) => (React.createElement("dl", { className: ["description-list", className !== null && className !== void 0 ? className : ""].filter(Boolean).join(" "), style: labelWidth ? { "--description-list-label-width": labelWidth } : undefined }, items.map((item, index) => (React.createElement("div", { className: "description-list__row", key: index },
    React.createElement("dt", { className: "description-list__label" }, item.label),
    React.createElement("dd", { className: "description-list__value" }, isEmpty(item.value) ? React.createElement("span", { className: "description-list__empty" }, emptyText) : item.value))))));
