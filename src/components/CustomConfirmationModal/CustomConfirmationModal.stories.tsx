import * as React from "react";
import { Meta } from "@storybook/react";
import { ModalSize } from "../Modal/Modal";
import { CustomConfirmationModal } from "./CustomConfirmationModal";
import { CustomButton, ButtonType } from "../CustomButton/CustomButton";

export default {
    component: CustomConfirmationModal,
    title: "Components/CustomConfirmationModal",
} as Meta;

const CustomConfirmationModalExample = ({
    modalId,
    children,
    modalSize,
    submitButtonType,
    header = "Bekräfta",
    submitText = "Bekräfta",
}: {
    modalId: string;
    header?: string;
    children: string;
    submitText?: string;
    modalSize?: ModalSize;
    submitButtonType?: ButtonType;
}) => {
    const [isOpen, setIsOpen] = React.useState(false);

    const handleOpen = () => {
        setIsOpen(true);
    };

    const handleClose = () => {
        setIsOpen(false);
    };

    const handleSubmit = () => {
        console.log("Submitted");
        setIsOpen(false);
    };

    return (
        <>
            <CustomButton
                onClick={handleOpen}
                buttonType={ButtonType.general}
                buttonText="Öppna bekräftelsemodal"
            />
            <CustomConfirmationModal
                header={header}
                isOpen={isOpen}
                modalId={modalId}
                modalSize={modalSize}
                onClose={handleClose}
                onSubmit={handleSubmit}
                submitText={submitText}
                submitButtonType={submitButtonType}
            >
                <p>{children}</p>
            </CustomConfirmationModal>
        </>
    );
};

export const Confirmation = () => (
    <CustomConfirmationModalExample
        modalId="custom-confirmation-modal"
        children="Är du säker på att du vill fortsätta?"
    />
);

export const DeleteConfirmation = () => (
    <CustomConfirmationModalExample
        header="Ta bort"
        submitText="Ta bort"
        submitButtonType={ButtonType.delete}
        modalId="custom-confirmation-modal-delete"
        children="Är du säker på att du vill ta bort posten? Detta går inte att ångra. Du kommer absolut inte kunna återställa den."
    />
);

