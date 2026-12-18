import * as React from "react";
export declare enum ButtonType {
    create = "btn-primary btn-create",
    createAlt = "btn-outline-primary btn-create-alt",
    edit = "btn-primary btn-edit",
    editAlt = "btn-outline-primary btn-edit-alt",
    editAltNoOutline = "text-secondary border-0",
    credit = "btn-warning",
    download = "btn-primary btn-download",
    pdf = "btn-primary btn-pdf",
    excel = "btn-primary btn-excel",
    excelAlt = "text-secondary px-0 border-0",
    excelOutline = "btn-outline-primary",
    general = "btn-outline-dark",
    success = "btn-success",
    warning = "btn-warning",
    delete = "btn-danger",
    deleteAlt = "btn-outline-danger",
    primary = "btn-primary",
    default = "btn-primary",
    link = "btn-link",
    search = "btn-outline-secondary btn-search"
}
export interface ICustomButton {
    buttonType: ButtonType;
    buttonText?: string;
    type?: "button" | "submit" | "reset";
    isLoading?: boolean;
    tooltipPlacement?: "top" | "bottom" | "left" | "right";
}
export declare const CustomButton: React.FunctionComponent<ICustomButton & React.HTMLProps<HTMLButtonElement>>;
