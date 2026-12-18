import * as React from "react";
import { CustomButton, ButtonType } from "./CustomButton";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHamburger } from "@fortawesome/free-solid-svg-icons";

export default {
  title: "Components/CustomButton",
  component: CustomButton,
};

export const General = () => (
  <CustomButton buttonText="General" buttonType={ButtonType.general} />
);
export const Create = () => (
  <CustomButton buttonText="Create" buttonType={ButtonType.create} />
);
export const CreateAlt = () => (
  <CustomButton buttonText="Create" buttonType={ButtonType.createAlt} />
);
export const Credit = () => (
  <CustomButton buttonText="Credit" buttonType={ButtonType.credit} />
);
export const Delete = () => (
  <CustomButton buttonText="Delete" buttonType={ButtonType.delete} />
);
export const DeleteAlt = () => (
  <CustomButton buttonText="Delete" buttonType={ButtonType.deleteAlt} />
);
export const Download = () => (
  <CustomButton buttonText="Download" buttonType={ButtonType.download} />
);
export const Edit = () => (
  <CustomButton buttonText="Edit" buttonType={ButtonType.edit} />
);
export const EditAlt = () => (
  <CustomButton buttonText="Edit" buttonType={ButtonType.editAlt} />
);
export const EditAltNoOutline = () => (
  <CustomButton buttonText="Edit" buttonType={ButtonType.editAltNoOutline} />
);
export const Excel = () => (
  <CustomButton
    buttonText="Exportera till Excel"
    buttonType={ButtonType.excel}
  />
);
export const ExcelAlt = () => (
  <CustomButton
    buttonText="Exportera till Excel"
    buttonType={ButtonType.excelAlt}
  />
);
export const ExcelOutline = () => (
  <CustomButton
    buttonText="Exportera till Excel"
    buttonType={ButtonType.excelOutline}
  />
);
export const Pdf = () => (
  <CustomButton buttonText="Pdf" buttonType={ButtonType.pdf} />
);
export const Success = () => (
  <CustomButton buttonText="Success" buttonType={ButtonType.success} />
);
export const Warning = () => (
  <CustomButton buttonText="Warning" buttonType={ButtonType.warning} />
);
export const GeneralLoading = () => (
  <CustomButton
    buttonText="General loading"
    buttonType={ButtonType.warning}
    isLoading
  />
);

export const WithTooltip = () => (
  <CustomButton
    buttonText="Hover me"
    buttonType={ButtonType.general}
    title="This is a tooltip"
    tooltipPlacement="bottom"
  />
);

export const DisabledWithTooltip = () => (
  <CustomButton
    buttonText="Disabled"
    buttonType={ButtonType.general}
    title="This action is currently unavailable"
    disabled
  />
);

export const WithChildren = () => (
  <CustomButton buttonText="With Children" buttonType={ButtonType.general}>
    <span>
      <b>Child</b> Element <FontAwesomeIcon icon={faHamburger} />
    </span>
  </CustomButton>
);
