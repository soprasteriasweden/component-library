import * as React from "react";
import "../../assets/styles/SectionCard.style.scss";
export const SectionCard = ({ title, headingLevel = 3, description, actions, nested = false, collapsible = false, defaultOpen = true, invalid = false, id, className, showBackground = true, children, }) => {
    const generatedId = React.useId();
    const baseId = id !== null && id !== void 0 ? id : generatedId;
    const headingId = `${baseId}-heading`;
    const bodyId = `${baseId}-body`;
    const [isOpen, setIsOpen] = React.useState(defaultOpen);
    const HeadingTag = `h${headingLevel}`;
    const isExpanded = !collapsible || isOpen;
    const classNames = [
        "section-card",
        nested ? "section-card--nested" : "",
        invalid ? "section-card--invalid" : "",
        !showBackground ? "section-card--plain" : "",
        className !== null && className !== void 0 ? className : "",
    ]
        .filter(Boolean)
        .join(" ");
    return (React.createElement("section", { className: classNames, "aria-labelledby": headingId },
        React.createElement("header", { className: "section-card__header" },
            React.createElement("div", { className: "section-card__heading" },
                React.createElement(HeadingTag, { id: headingId, className: "section-card__title" }, collapsible ? (React.createElement("button", { type: "button", className: "section-card__toggle", "aria-expanded": isExpanded, "aria-controls": bodyId, onClick: () => setIsOpen((open) => !open) },
                    React.createElement("span", { className: `section-card__chevron${isExpanded ? " section-card__chevron--open" : ""}`, "aria-hidden": "true" }),
                    title)) : (title)),
                description && (React.createElement("p", { className: "section-card__description" }, description))),
            actions && React.createElement("div", { className: "section-card__actions" }, actions)),
        React.createElement("div", { id: bodyId, className: "section-card__body", hidden: !isExpanded }, children)));
};
