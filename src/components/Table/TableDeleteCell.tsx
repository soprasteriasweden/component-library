import * as React from "react";
import { CustomButton, ButtonType } from "../CustomButton/CustomButton";
import "../../assets/styles/TableDeleteCell.style.scss";
import "../../assets/styles/TableStyle.scss";

export interface ITableDeleteCell {
  onClick: React.MouseEventHandler<HTMLButtonElement>;
  buttonText?: string;
  ariaLabel?: string;
  disabled?: boolean;
}

export const TableDeleteCell: React.FunctionComponent<ITableDeleteCell> = ({
  onClick,
  buttonText,
  ariaLabel = buttonText || "Ta bort",
  disabled = false,
}) => (
  <td className="table-delete-cell">
    <CustomButton
      buttonType={ButtonType.deleteAlt}
      buttonText={buttonText || ""}
      aria-label={ariaLabel}
      title={ariaLabel}
      disabled={disabled}
      onClick={onClick}
    />
  </td>
);
