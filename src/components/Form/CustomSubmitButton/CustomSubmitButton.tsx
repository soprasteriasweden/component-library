import * as React from "react";
import { useFormContext } from "react-hook-form";
import { ButtonType, CustomButton, ICustomButton } from "../../CustomButton/CustomButton";

/** @deprecated Use ButtonType instead. Kept for backwards compatibility. */
export const CustomSubmitButtonType = {
    default: ButtonType.primary,
    alternative: ButtonType.link,
    search: ButtonType.search,
    excel: ButtonType.excelAlt
} as const;

export type CustomSubmitButtonType = typeof CustomSubmitButtonType[keyof typeof CustomSubmitButtonType];

export interface ICustomSubmitButton extends Omit<ICustomButton, "type" | "buttonType"> {
    buttonType?: ButtonType;
    onButtonSubmit?: (data: any) => any;
}

export const CustomSubmitButton: React.FunctionComponent<ICustomSubmitButton & Omit<React.HTMLProps<HTMLButtonElement>, "type">> = ({
    onButtonSubmit,
    buttonType = ButtonType.primary,
    ...buttonProps
}) => {
    const { handleSubmit } = useFormContext();

    return (
        <CustomButton
            {...buttonProps}
            type="submit"
            buttonType={buttonType}
            onClick={onButtonSubmit ? handleSubmit(onButtonSubmit) : undefined}
        />
    );
};