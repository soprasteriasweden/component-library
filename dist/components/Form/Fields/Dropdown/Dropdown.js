import * as React from "react";
import { useFormContext } from 'react-hook-form';
import Select, { createFilter } from 'react-select';
import "../../../../assets/styles/Dropdown.style.scss";
import { SelectStyles, MenuList } from "../../../MenuList/MenuList";
import { getNestedObjectValue } from "../../../../utils/utils";
export const Dropdown = ({ items, defaultValue, labelCol, inputCol, name, isLoading, onValueChange, required, label, useFixedListItemHeight, disabled, isClearable, placeholder, resetValue, clearValueIfNoInitalValue, errorMessage, noOptionsMessage, getItemLabel }) => {
    var _a;
    const { register, setValue, formState: { errors }, unregister } = useFormContext();
    const [selectedValue, setSelectedValue] = React.useState();
    const [options, setOptions] = React.useState();
    var selectRef = React.useRef();
    React.useEffect(() => {
        var _a, _b;
        (_a = document.getElementById("clear-form")) === null || _a === void 0 ? void 0 : _a.removeEventListener("click", handleResetValue);
        if (!disabled && items && (isClearable || items.length > 1)) {
            (_b = document.getElementById("clear-form")) === null || _b === void 0 ? void 0 : _b.addEventListener("click", handleResetValue);
        }
        return () => {
            var _a;
            (_a = document.getElementById("clear-form")) === null || _a === void 0 ? void 0 : _a.removeEventListener("click", handleResetValue);
        };
    }, [items]);
    React.useEffect(() => {
        handleResetValue();
    }, [resetValue]);
    React.useEffect(() => {
        if (disabled === true) {
            handleResetValue();
        }
    }, [disabled]);
    const handleResetValue = () => {
        if (selectRef === null || selectRef === void 0 ? void 0 : selectRef.current) {
            selectRef.current.clearValue();
            setValue(name, undefined);
            setSelectedValue(undefined);
        }
    };
    React.useEffect(() => {
        register(name, { required: required });
        if (items) {
            const mappedOptions = items.map((item) => {
                var _a, _b;
                return {
                    value: (_a = item.id) === null || _a === void 0 ? void 0 : _a.toString(),
                    label: getItemLabel(item),
                    selected: defaultValue !== undefined && ((_b = item.id) === null || _b === void 0 ? void 0 : _b.toString()) === defaultValue
                };
            });
            const initalValue = mappedOptions.find((option) => { return option.selected === true; });
            if (initalValue) {
                setValue(name, initalValue.value);
                setSelectedValue(initalValue);
            }
            else {
                if (clearValueIfNoInitalValue) {
                    selectRef.current.clearValue();
                }
                setValue(name, undefined);
                setSelectedValue(undefined);
            }
            setOptions(mappedOptions);
        }
        return () => {
            unregister(name);
        };
    }, [items, defaultValue, required]);
    const onChange = (selectedOption) => {
        var _a;
        if (selectedOption) {
            setValue(name, selectedOption.value);
            setSelectedValue(selectedOption);
        }
        else {
            setValue(name, undefined);
            setSelectedValue(undefined);
        }
        if (onValueChange) {
            onValueChange((_a = selectedOption === null || selectedOption === void 0 ? void 0 : selectedOption.value) !== null && _a !== void 0 ? _a : "");
        }
    };
    const errorType = (_a = getNestedObjectValue(errors, name)) === null || _a === void 0 ? void 0 : _a.type;
    return (React.createElement("div", { className: "form-group row" },
        React.createElement("label", { className: `col-${labelCol !== null && labelCol !== void 0 ? labelCol : 4} col-form-label` },
            label,
            ":",
            required ? "*" : ""),
        React.createElement("div", { className: `col-${inputCol !== null && inputCol !== void 0 ? inputCol : 8}` },
            React.createElement(Select, { ref: selectRef, isLoading: isLoading, loadingMessage: () => "Laddar...", noOptionsMessage: () => { return noOptionsMessage ? noOptionsMessage : "No options available"; }, placeholder: placeholder, filterOption: createFilter({
                    ignoreAccents: false,
                    matchFrom: 'any',
                    stringify: option => `${option.label}`
                }), options: options, isOptionSelected: (option) => option.value === (selectedValue === null || selectedValue === void 0 ? void 0 : selectedValue.value), value: selectedValue, onChange: (selectedOption) => onChange(selectedOption), components: useFixedListItemHeight ? { MenuList } : undefined, styles: useFixedListItemHeight ? SelectStyles : undefined, isDisabled: disabled === true || (disabled === undefined && defaultValue !== undefined && (options === null || options === void 0 ? void 0 : options.length) === 0), isClearable: isClearable !== undefined ? isClearable : true, classNamePrefix: "custom-dropdown-styling" }),
            React.createElement("span", { className: "text-danger" }, errorType === "required" && (errorMessage ? errorMessage : label + " måste anges")))));
};
