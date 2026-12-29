import * as React from "react";
import { IMultiSelect } from '../../../../models/IFormInput';
import { useFormContext } from 'react-hook-form';
import Select, { createFilter } from 'react-select';
import { SelectStyles } from "../../../MenuList/MenuList";
import { getNestedObjectValue } from "../../../../utils/utils";
import { InputIconTooltip } from "../TooltipItem/InputIconTooltip";
import { faQuestionCircle } from "@fortawesome/free-solid-svg-icons";

export const MultiSelect: React.FunctionComponent<IMultiSelect> = ({ values, defaultValue, labelCol, inputCol, name, onValueChange, isLoading, isMultiple, label, required, requiredValidationMessage, placeholder, disabled, isClearable, resetValue, tooltipDescription }) => {

    const { register, unregister, setValue, formState: { errors, isSubmitted } } = useFormContext();
    const [selectedValue, setSelectedValue] = React.useState<IOption | IOption[]>();
    const [options, setOptions] = React.useState<IOption[]>([])
    var selectRef = React.useRef<any>();
    const isResetting = React.useRef(false);
    const inputId = React.useId();
    const errorId = `${inputId}-error`;

    interface IOption {
        value: string;
        label: string;
        selected?: boolean;
    }

    React.useEffect(() => {
        register(name, { required: required });

        return () => {
            unregister(name);
        };
    }, []);

    React.useEffect(() => {
        const options = values.map<IOption>((listItem) => {
            return {
                value: listItem.value,
                label: listItem.text,
                selected: typeof defaultValue === "string" || typeof defaultValue === "undefined"
                    ? listItem.value == defaultValue
                    : defaultValue.indexOf(listItem.value) != -1
            }
        });

        setOptions(options);

        const initalValue = options.filter((option) => option.selected);
        setSelectedValue(initalValue);

        if (!isMultiple && initalValue.length === 1) {
            setValue(name, initalValue[0].value);
        } else if (isMultiple) {
            setValue(name, initalValue.map((val) => val.value));
        }

        document.getElementById("clear-form")?.removeEventListener("click", handleResetValue);
        if (!disabled && values && (isClearable || values.length > 1)) {
            document.getElementById("clear-form")?.addEventListener("click", handleResetValue);
        }

        return () => {
            document.getElementById("clear-form")?.removeEventListener("click", handleResetValue);
        }
    }, [values, defaultValue]);

    React.useEffect(() => {
        handleResetValue();
    }, [resetValue])

    const handleResetValue = () => {
        if (selectRef?.current) {
            isResetting.current = true;
            selectRef.current.clearValue();
            isResetting.current = false;
            setValue(name, undefined);
            setSelectedValue(undefined);
        }
    }

    const onChange = (selectedOption: any | null) => {
        // Revalidate after the first submit (like react-hook-form's default reValidateMode) so the required message follows the selection.
        const setValueOptions = { shouldValidate: isSubmitted && !isResetting.current };

        if (selectedOption) {
            if (isMultiple) {
                var values = selectedOption.map((option: any) => { return option.value })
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
    }

    const errorType = getNestedObjectValue(errors, name)?.type;

    return (
        <div className="form-group row">
            <label htmlFor={inputId} className={`col-${labelCol ?? 4} col-form-label`}>{label}:{required ? "*" : ""}</label>
            <div className={`col-${inputCol ?? 8}`}>
                <div className="input-group">
                    <div className="flex-grow-1" style={{ minWidth: 0 }}>
                        <Select
                            ref={selectRef}
                            inputId={inputId}
                            aria-invalid={errorType === "required"}
                            aria-errormessage={errorType === "required" ? errorId : undefined}
                            placeholder={placeholder}
                            filterOption={createFilter({
                                ignoreAccents: false,
                                matchFrom: 'any',
                                stringify: (option: { label: any; }) => `${option.label}`
                            })}
                            styles={SelectStyles}
                            options={options}
                            value={selectedValue}
                            onChange={(selectedOption: any) => onChange(selectedOption)}
                            isLoading={isLoading}
                            loadingMessage={() => "Laddar"}
                            isMulti={isMultiple}
                            isDisabled={disabled === true}
                        />
                    </div>
                    {tooltipDescription && (
                        <InputIconTooltip
                            description={tooltipDescription}
                            icon={faQuestionCircle}
                        />
                    )}
                </div>
                <span id={errorId} className="text-danger">{errorType === "required" && (requiredValidationMessage || "Välj minst ett värde")}</span>
            </div>
        </div>
    )
}