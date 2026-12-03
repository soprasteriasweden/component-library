var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
import * as React from "react";
import { useFormContext } from "react-hook-form";
import { ButtonType, CustomButton } from "../../CustomButton/CustomButton";
/** @deprecated Use ButtonType instead. Kept for backwards compatibility. */
export const CustomSubmitButtonType = {
    default: ButtonType.primary,
    alternative: ButtonType.link,
    search: ButtonType.search,
    excel: ButtonType.excelAlt
};
export const CustomSubmitButton = (_a) => {
    var { onButtonSubmit, buttonType = ButtonType.primary } = _a, buttonProps = __rest(_a, ["onButtonSubmit", "buttonType"]);
    const { handleSubmit } = useFormContext();
    return (React.createElement(CustomButton, Object.assign({}, buttonProps, { type: "submit", buttonType: buttonType, onClick: onButtonSubmit ? handleSubmit(onButtonSubmit) : undefined })));
};
