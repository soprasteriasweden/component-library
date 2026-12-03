import * as React from "react";
import { Tooltip } from "bootstrap";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faPen, faDownload, faFilePdf, faFileExcel, faTrash, faSearch } from '@fortawesome/free-solid-svg-icons';

export enum ButtonType {
    create = "btn-primary btn-create",
    createAlt = "btn-outline-primary btn-create-alt",
    edit = "btn-primary btn-edit",
    editAlt = "btn-outline-primary btn-edit-alt",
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

export const CustomButton: React.FunctionComponent<ICustomButton & React.HTMLProps<HTMLButtonElement>> = (props) => {

    const { buttonType, buttonText, isLoading, children, disabled, title = "", tooltipPlacement = "right", type = "button", ...buttonProps } = props;
    const tooltipRef = React.useRef<HTMLSpanElement>(null);

    React.useEffect(() => {
        const tooltipTitle = isLoading ? "Laddar..." : title;

        if (!tooltipRef.current || !tooltipTitle) {
            return;
        }

        const tooltip = new Tooltip(tooltipRef.current, {
            title: tooltipTitle,
            placement: tooltipPlacement,
            html: true
        });

        return () => {
            tooltip.dispose();
        };
    }, [isLoading, title]);

    const iconMap: { [key in ButtonType]?: React.ReactNode } = {
        [ButtonType.create]: <FontAwesomeIcon icon={faPlus} />,
        [ButtonType.createAlt]: <FontAwesomeIcon icon={faPlus} />,
        [ButtonType.edit]: <FontAwesomeIcon icon={faPen} />,
        [ButtonType.editAlt]: <FontAwesomeIcon icon={faPen} />,
        [ButtonType.download]: <FontAwesomeIcon icon={faDownload} />,
        [ButtonType.pdf]: <FontAwesomeIcon icon={faFilePdf} />,
        [ButtonType.excel]: <FontAwesomeIcon icon={faFileExcel} />,
        [ButtonType.excelAlt]: <FontAwesomeIcon icon={faFileExcel} />,
        [ButtonType.excelOutline]: <FontAwesomeIcon icon={faFileExcel} />,
        [ButtonType.delete]: <FontAwesomeIcon icon={faTrash} />,
        [ButtonType.deleteAlt]: <FontAwesomeIcon icon={faTrash} />,
        [ButtonType.search]: <FontAwesomeIcon icon={faSearch} />
    };

    const renderIcon = (buttonType: ButtonType) => {
        return iconMap[buttonType] || null;
    };

    const defaultTextMap: { [key in ButtonType]?: string } = {
        [ButtonType.editAlt]: "Ändra",
        [ButtonType.delete]: "Ta bort",
        [ButtonType.credit]: "Kreditera",
    };

    const resolvedButtonText = buttonText || defaultTextMap[buttonType] || "";

    return (
        <span
            ref={tooltipRef}
            className={`d-inline-block ${isLoading || disabled ? "cursor-not-allowed" : ""}`}
                data-bs-toggle="tooltip"
            data-bs-placement={tooltipPlacement}
        >
            <button
                {...buttonProps}
                type={type}
                className={`btn btn-sm ${buttonType}`}
                disabled={isLoading || disabled}
            >
                {isLoading && <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>}
                {renderIcon(buttonType)} {children ?? resolvedButtonText}
            </button>
        </span>
    );
};