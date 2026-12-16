import React from "react";
import { CustomButton, ButtonType } from "../CustomButton/CustomButton";
import { Modal, ModalBody, ModalFooter } from "../Modal/Modal";
import type { IModal } from "../Modal/Modal";

export interface ICustomConfirmationModal extends IModal {
    submitText?: string;
    onSubmit: () => void;
    submitButtonType?: ButtonType;
}

export const CustomConfirmationModal = ({ isOpen, onClose, onSubmit, modalId, modalSize, header, scrollable, submitText, submitButtonType, children }: ICustomConfirmationModal) => (
    <Modal header={header} modalId={modalId} modalSize={modalSize} isOpen={isOpen} onClose={onClose} scrollable={scrollable}>
        <ModalBody>
           {children}   
        </ModalBody>
        <ModalFooter>
            <div className="btn-group gap-2" role="group">
                <CustomButton buttonType={ButtonType.general} buttonText="Avbryt" onClick={onClose} />
                <CustomButton buttonType={submitButtonType ?? ButtonType.default } buttonText={submitText} onClick={onSubmit} />
            </div>
        </ModalFooter>
    </Modal>
);