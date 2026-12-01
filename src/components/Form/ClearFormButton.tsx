import * as React from "react";
import { ButtonType, CustomButton } from '../CustomButton/CustomButton';

interface IClearFormButton {
    buttonText?: string;
    disabled?: boolean;
}
export const ClearFormButton: React.FunctionComponent<IClearFormButton> = ({ buttonText = "Rensa", disabled = false }) => {

    return (
        <CustomButton id="clear-form" buttonType={ButtonType.general} buttonText={buttonText} disabled={disabled} />
    )
}