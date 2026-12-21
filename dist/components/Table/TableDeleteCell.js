import * as React from "react";
import { CustomButton, ButtonType } from "../CustomButton/CustomButton";
import "../../assets/styles/TableDeleteCell.style.scss";
import "../../assets/styles/TableStyle.scss";
export const TableDeleteCell = ({ onClick, buttonText, ariaLabel = buttonText || "Ta bort", disabled = false, }) => (React.createElement("td", { className: "table-delete-cell" },
    React.createElement(CustomButton, { buttonType: ButtonType.deleteAlt, buttonText: buttonText || "", "aria-label": ariaLabel, title: ariaLabel, disabled: disabled, onClick: onClick })));
