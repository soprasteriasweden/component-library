var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
import * as React from "react";
import { Tooltip } from "bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faPen, faDownload, faFilePdf, faFileExcel, faTrash, faSearch, } from "@fortawesome/free-solid-svg-icons";
export var ButtonType;
(function (ButtonType) {
    ButtonType["create"] = "btn-primary btn-create";
    ButtonType["createAlt"] = "btn-outline-primary btn-create-alt";
    ButtonType["edit"] = "btn-primary btn-edit";
    ButtonType["editAlt"] = "btn-outline-primary btn-edit-alt";
    ButtonType["editAltNoOutline"] = "text-secondary border-0";
    ButtonType["credit"] = "btn-warning";
    ButtonType["download"] = "btn-primary btn-download";
    ButtonType["pdf"] = "btn-primary btn-pdf";
    ButtonType["excel"] = "btn-primary btn-excel";
    ButtonType["excelAlt"] = "text-secondary px-0 border-0";
    ButtonType["excelOutline"] = "btn-outline-primary";
    ButtonType["general"] = "btn-outline-dark";
    ButtonType["success"] = "btn-success";
    ButtonType["warning"] = "btn-warning";
    ButtonType["delete"] = "btn-danger";
    ButtonType["deleteAlt"] = "btn-outline-danger";
    ButtonType["primary"] = "btn-primary";
    ButtonType["default"] = "btn-primary";
    ButtonType["link"] = "btn-link";
    ButtonType["search"] = "btn-outline-secondary btn-search";
})(ButtonType || (ButtonType = {}));
export const CustomButton = (props) => {
    const { buttonType, buttonText, isLoading, children, disabled, title = "", tooltipPlacement = "right", type = "button" } = props, buttonProps = __rest(props, ["buttonType", "buttonText", "isLoading", "children", "disabled", "title", "tooltipPlacement", "type"]);
    const tooltipRef = React.useRef(null);
    React.useEffect(() => {
        const tooltipTitle = isLoading ? "Laddar..." : title;
        if (!tooltipRef.current || !tooltipTitle) {
            return;
        }
        const tooltip = new Tooltip(tooltipRef.current, {
            title: tooltipTitle,
            placement: tooltipPlacement,
            html: true,
        });
        return () => {
            tooltip.dispose();
        };
    }, [isLoading, title]);
    const iconMap = {
        [ButtonType.create]: React.createElement(FontAwesomeIcon, { icon: faPlus }),
        [ButtonType.createAlt]: React.createElement(FontAwesomeIcon, { icon: faPlus }),
        [ButtonType.edit]: React.createElement(FontAwesomeIcon, { icon: faPen }),
        [ButtonType.editAlt]: React.createElement(FontAwesomeIcon, { icon: faPen }),
        [ButtonType.editAltNoOutline]: React.createElement(FontAwesomeIcon, { icon: faPen }),
        [ButtonType.download]: React.createElement(FontAwesomeIcon, { icon: faDownload }),
        [ButtonType.pdf]: React.createElement(FontAwesomeIcon, { icon: faFilePdf }),
        [ButtonType.excel]: React.createElement(FontAwesomeIcon, { icon: faFileExcel }),
        [ButtonType.excelAlt]: React.createElement(FontAwesomeIcon, { icon: faFileExcel }),
        [ButtonType.excelOutline]: React.createElement(FontAwesomeIcon, { icon: faFileExcel }),
        [ButtonType.delete]: React.createElement(FontAwesomeIcon, { icon: faTrash }),
        [ButtonType.deleteAlt]: React.createElement(FontAwesomeIcon, { icon: faTrash }),
        [ButtonType.search]: React.createElement(FontAwesomeIcon, { icon: faSearch }),
    };
    const renderIcon = (buttonType) => {
        return iconMap[buttonType] || null;
    };
    const defaultTextMap = {
        [ButtonType.editAlt]: "Ändra",
        [ButtonType.delete]: "Ta bort",
        [ButtonType.credit]: "Kreditera",
    };
    const resolvedButtonText = buttonText || defaultTextMap[buttonType] || "";
    return (React.createElement("span", { ref: tooltipRef, className: `d-inline-block ${isLoading || disabled ? "cursor-not-allowed" : ""}`, "data-bs-toggle": "tooltip", "data-bs-placement": tooltipPlacement },
        React.createElement("button", Object.assign({}, buttonProps, { type: type, className: `btn btn-sm ${buttonType}`, disabled: isLoading || disabled }),
            isLoading && (React.createElement("span", { className: "spinner-border spinner-border-sm", role: "status", "aria-hidden": "true" })),
            renderIcon(buttonType),
            " ", children !== null && children !== void 0 ? children : resolvedButtonText)));
};
