import React from "react";
import { CustomButton, ButtonType } from "../CustomButton/CustomButton";
import { Modal, ModalBody, ModalFooter } from "../Modal/Modal";
export const CustomConfirmationModal = ({ isOpen, onClose, onSubmit, modalId, modalSize, header, scrollable, submitText, submitButtonType, children }) => (React.createElement(Modal, { header: header, modalId: modalId, modalSize: modalSize, isOpen: isOpen, onClose: onClose, scrollable: scrollable },
    React.createElement(ModalBody, null, children),
    React.createElement(ModalFooter, null,
        React.createElement("div", { className: "btn-group gap-2", role: "group" },
            React.createElement(CustomButton, { buttonType: ButtonType.general, buttonText: "Avbryt", onClick: onClose }),
            React.createElement(CustomButton, { buttonType: submitButtonType !== null && submitButtonType !== void 0 ? submitButtonType : ButtonType.default, buttonText: submitText, onClick: onSubmit })))));
