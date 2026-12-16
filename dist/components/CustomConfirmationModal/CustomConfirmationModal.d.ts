import React from "react";
import { ButtonType } from "../CustomButton/CustomButton";
import type { IModal } from "../Modal/Modal";
export interface ICustomConfirmationModal extends IModal {
    submitText?: string;
    onSubmit: () => void;
    submitButtonType?: ButtonType;
}
export declare const CustomConfirmationModal: ({ isOpen, onClose, onSubmit, modalId, modalSize, header, scrollable, submitText, submitButtonType, children }: ICustomConfirmationModal) => React.JSX.Element;
