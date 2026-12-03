import * as React from "react";
import { ButtonType, ICustomButton } from "../../CustomButton/CustomButton";
/** @deprecated Use ButtonType instead. Kept for backwards compatibility. */
export declare const CustomSubmitButtonType: {
    readonly default: ButtonType.primary;
    readonly alternative: ButtonType.link;
    readonly search: ButtonType.search;
    readonly excel: ButtonType.excelAlt;
};
export type CustomSubmitButtonType = typeof CustomSubmitButtonType[keyof typeof CustomSubmitButtonType];
export interface ICustomSubmitButton extends Omit<ICustomButton, "type" | "buttonType"> {
    buttonType?: ButtonType;
    onButtonSubmit?: (data: any) => any;
}
export declare const CustomSubmitButton: React.FunctionComponent<ICustomSubmitButton & Omit<React.HTMLProps<HTMLButtonElement>, "type">>;
