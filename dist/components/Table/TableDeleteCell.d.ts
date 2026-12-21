import * as React from "react";
import "../../assets/styles/TableDeleteCell.style.scss";
import "../../assets/styles/TableStyle.scss";
export interface ITableDeleteCell {
    onClick: React.MouseEventHandler<HTMLButtonElement>;
    buttonText?: string;
    ariaLabel?: string;
    disabled?: boolean;
}
export declare const TableDeleteCell: React.FunctionComponent<ITableDeleteCell>;
