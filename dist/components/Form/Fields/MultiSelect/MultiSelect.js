import * as React from "react";
import { useFormContext } from 'react-hook-form';
import Select, { createFilter } from 'react-select';
import { SelectStyles } from "../../../MenuList/MenuList";
import { getNestedObjectValue } from "../../../../utils/utils";
import { InputIconTooltip } from "../TooltipItem/InputIconTooltip";
import { faQuestionCircle } from "@fortawesome/free-solid-svg-icons";
export const MultiSelect = ({ values, defaultValue, labelCol, inputCol, name, onValueChange, isLoading, isMultiple, label, required, requiredValidationMessage, placeholder, disabled, isClearable, resetValue, tooltipDescription }) => {
    var _a;
    const { register, unregister, setValue, formState: { errors, isSubmitted } } = useFormContext();
    const [selectedValue, setSelectedValue] = React.useState();
    const [options, setOptions] = React.useState([]);
    var selectRef = React.useRef();
    const isResetting = React.useRef(false);
    const inputId = React.useId();
    const errorId = `${inputId}-error`;
    React.useEffect(() => {
        register(name, { required: required });
        return () => {
            unregister(name);
        };
    }, []);
    React.useEffect(() => {
        var _a, _b;
        const options = values.map((listItem) => {
            return {
                value: listItem.value,
                label: listItem.text,
                selected: typeof defaultValue === "string" || typeof defaultValue === "undefined"
                    ? listItem.value == defaultValue
                    : defaultValue.indexOf(listItem.value) != -1
            };
        });
        setOptions(options);
        const initalValue = options.filter((option) => option.selected);
        setSelectedValue(initalValue);
        if (!isMultiple && initalValue.length === 1) {
            setValue(name, initalValue[0].value);
        }
        else if (isMultiple) {
            setValue(name, initalValue.map((val) => val.value));
        }
        (_a = document.getElementById("clear-form")) === null || _a === void 0 ? void 0 : _a.removeEventListener("click", handleResetValue);
        if (!disabled && values && (isClearable || values.length > 1)) {
            (_b = document.getElementById("clear-form")) === null || _b === void 0 ? void 0 : _b.addEventListener("click", handleResetValue);
        }
        return () => {
            var _a;
            (_a = document.getElementById("clear-form")) === null || _a === void 0 ? void 0 : _a.removeEventListener("click", handleResetValue);
        };
    }, [values, defaultValue]);
    React.useEffect(() => {
        handleResetValue();
    }, [resetValue]);
    const handleResetValue = () => {
        if (selectRef === null || selectRef === void 0 ? void 0 : selectRef.current) {
            isResetting.current = true;
            selectRef.current.clearValue();
            isResetting.current = false;
            setValue(name, undefined);
            setSelectedValue(undefined);
        }
    };
    const onChange = (selectedOption) => {
        // Revalidate after the first submit (like react-hook-form's default reValidateMode) so the required message follows the selection.
        const setValueOptions = { shouldValidate: isSubmitted && !isResetting.current };
        if (selectedOption) {
            if (isMultiple) {
                var values = selectedOption.map((option) => { return option.value; });
                setValue(name, values, setValueOptions);
                setSelectedValue(selectedOption);
                if (onValueChange) {
                    onValueChange(values);
                }
            }
            else {
                setValue(name, selectedOption.value, setValueOptions);
                setSelectedValue(selectedOption);
                if (onValueChange) {
                    onValueChange(selectedOption.value);
                }
            }
        }
        else {
            setValue(name, isMultiple ? undefined : undefined, setValueOptions);
            setSelectedValue(isMultiple ? undefined : undefined);
            if (onValueChange) {
                onValueChange(isMultiple ? undefined : undefined);
            }
        }
    };
    const errorType = (_a = getNestedObjectValue(errors, name)) === null || _a === void 0 ? void 0 : _a.type;
    return (React.createElement("div", { className: "form-group row" },
        React.createElement("label", { htmlFor: inputId, className: `col-${labelCol !== null && labelCol !== void 0 ? labelCol : 4} col-form-label` },
            label,
            ":",
            required ? "*" : ""),
        React.createElement("div", { className: `col-${inputCol !== null && inputCol !== void 0 ? inputCol : 8}` },
            React.createElement("div", { className: "input-group" },
                React.createElement("div", { className: "flex-grow-1", style: { minWidth: 0 } },
                    React.createElement(Select, { ref: selectRef, inputId: inputId, "aria-invalid": errorType === "required", "aria-errormessage": errorType === "required" ? errorId : undefined, placeholder: placeholder, filterOption: createFilter({
                            ignoreAccents: false,
                            matchFrom: 'any',
                            stringify: (option) => `${option.label}`
                        }), styles: SelectStyles, options: options, value: selectedValue, onChange: (selectedOption) => onChange(selectedOption), isLoading: isLoading, loadingMessage: () => "Laddar", isMulti: isMultiple, isDisabled: disabled === true })),
                tooltipDescription && (React.createElement(InputIconTooltip, { description: tooltipDescription, icon: faQuestionCircle }))),
            React.createElement("span", { id: errorId, className: "text-danger" }, errorType === "required" && (requiredValidationMessage || "Välj minst ett värde")))));
};
