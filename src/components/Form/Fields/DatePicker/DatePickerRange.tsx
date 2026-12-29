import * as React from "react";
import '../../../../assets/styles/DatePicker.scss';
import '../../../../assets/styles/DatePickerRange.style.scss';
import { IDatePickerRange } from '../../../../models/IFormInput';
import { useFormContext } from 'react-hook-form';
import { sv } from 'date-fns/locale/sv';
import DatePicker, { registerLocale } from 'react-datepicker';
import { InputIconTooltip } from "../TooltipItem/InputIconTooltip";
import { faQuestionCircle } from "@fortawesome/free-solid-svg-icons";
import { getNestedObjectValue } from "../../../../utils/utils";

registerLocale('sv-se', sv);

// Anchor the calendar to the input's left edge and position it with "fixed",
// so it isn't clipped by an overflowing parent such as a scrollable modal body.
const popperSettings = {
    popperPlacement: "bottom-start",
    popperProps: { strategy: "fixed" }
} as const;

const requiredMark = (required?: boolean) => (required ? "*" : "");

export const DatePickerRange: React.FunctionComponent<IDatePickerRange> = ({
    name,
    nameSecondary,
    label,
    labelSecondary,
    className = "",
    inlineLabel,
    disabledFrom,
    disabledTo,
    requiredFrom,
    requiredTo,
    value,
    valueSecondary,
    min,
    minSecondary,
    onChangeFrom,
    onChangeTo,
    tooltipDescription,
    labelCol = 4,
    inputCol = 8
}) => {

    const [fromDate, setFromDate] = React.useState<Date | undefined | null>(value);
    const [toDate, setToDate] = React.useState<Date | undefined | null>(valueSecondary);
    const { register, unregister, setValue, clearErrors, formState: { errors } } = useFormContext();

    React.useEffect(() => {
        register(name, { required: requiredFrom });
        register(nameSecondary, { required: requiredTo });
        setValue(name, value?.toLocaleDateString("sv-se"));
        setValue(nameSecondary, valueSecondary?.toLocaleDateString("sv-se"));
        if (!disabledFrom) {
            document.getElementById("clear-form")?.addEventListener("click", resetValue);
        }

        return () => {
            clearErrors(name);
            clearErrors(nameSecondary);
            unregister(name);
            unregister(nameSecondary);
            document.getElementById("clear-form")?.removeEventListener("click", resetValue);
        }
    }, []);

    React.useEffect(() => {
        if (fromDate !== undefined) {
            setFromDate(value);
            setValue(name, value?.toLocaleDateString("sv-se"));
        }
    }, [value]);

    React.useEffect(() => {
        if (toDate !== undefined) {
            setToDate(valueSecondary);
            setValue(nameSecondary, valueSecondary?.toLocaleDateString("sv-se"));
        }
    }, [valueSecondary]);

    const resetValue = () => {
        setValue(name, undefined);
        setFromDate(undefined);
        onChangeFrom?.(null);
        setValue(nameSecondary, undefined);
        setToDate(undefined);
        onChangeTo?.(null);
    }

    const errorType = getNestedObjectValue(errors, name)?.type;
    const errorTypeSecondary = getNestedObjectValue(errors, nameSecondary)?.type;

    const labelClassName = inlineLabel ? `col-${labelCol} col-form-label col-form-label-sm` : "";

    // With a single label for the whole range, each input also needs hidden text telling the two apart.
    const rangeId = React.useId();
    const rangeLabelId = `${rangeId}-label`;
    const fromHintId = `${rangeId}-from`;
    const toHintId = `${rangeId}-to`;

    return (
        <div className={`${className} form-group ${inlineLabel ? "row" : ""}`}>
            {labelSecondary ? (
                // Two labels: one per input, so each date field is individually labelled
                <div className={labelClassName}>
                    <label htmlFor={name}>{label}{requiredMark(requiredFrom)}</label>
                    {" - "}
                    <label htmlFor={nameSecondary}>{labelSecondary}{requiredMark(requiredTo)}</label>:
                </div>
            ) : (
                // One label describing the whole range
                <label id={rangeLabelId} htmlFor={name} className={labelClassName}>
                    {label}:{requiredMark(requiredFrom || requiredTo)}
                </label>
            )}
            <div className={inlineLabel ? `col-${inputCol}` : ""}>
                {!labelSecondary && (
                    <>
                        <span id={fromHintId} hidden>startdatum</span>
                        <span id={toHintId} hidden>slutdatum</span>
                    </>
                )}
                <div className="input-group">
                    <div className="date-picker-range__wrapper">
                        <div className="date-picker-range__date">
                            <DatePicker
                                {...popperSettings}
                                name={name}
                                id={name}
                                ariaLabelledBy={labelSecondary ? undefined : `${rangeLabelId} ${fromHintId}`}
                                selected={fromDate}
                                onChange={date => {
                                    setFromDate(date);
                                    setValue(name, date?.toLocaleDateString("sv-se"), { shouldValidate: true });
                                    onChangeFrom?.(date);
                                }}
                                dateFormat="yyyy-MM-dd"
                                className={"form-control form-control-sm " + (disabledFrom ? "disabled " : "")}
                                disabled={disabledFrom}
                                minDate={min}
                                maxDate={toDate === null ? undefined : toDate}
                                autoComplete="off"
                                locale="sv-se"
                                showYearDropdown
                                showMonthDropdown
                                onChangeRaw={(e: any) => e.preventDefault()}
                                isClearable={!disabledFrom}
                            />
                            {errorType === "required" && (
                                <span className="text-danger d-block">Välj ett datum</span>
                            )}
                        </div>
                        <span
                            className="date-connector form-control-plaintext form-control-sm"
                            aria-hidden="true"> –
                        </span>

                        <div className="date-picker-range__date">
                            <DatePicker
                                {...popperSettings}
                                name={nameSecondary}
                                id={nameSecondary}
                                ariaLabelledBy={labelSecondary ? undefined : `${rangeLabelId} ${toHintId}`}
                                selected={toDate}
                                onChange={date => {
                                    setToDate(date);
                                    setValue(nameSecondary, date?.toLocaleDateString("sv-se"), { shouldValidate: true });
                                    onChangeTo?.(date);
                                }}
                                dateFormat="yyyy-MM-dd"
                                className={"form-control form-control-sm " + (disabledTo ? "disabled " : "")}
                                disabled={disabledTo}
                                minDate={minSecondary ? minSecondary : fromDate ?? new Date()}
                                autoComplete="off"
                                locale="sv-se"
                                showYearDropdown
                                showMonthDropdown
                                onChangeRaw={(e: any) => e.preventDefault()}
                                isClearable={!disabledTo}
                            />
                            {errorTypeSecondary === "required" && (
                                <span className="text-danger d-block">Välj ett datum</span>
                            )}
                        </div>
                    </div>

                    {tooltipDescription && (
                        <InputIconTooltip
                            description={tooltipDescription}
                            icon={faQuestionCircle}
                        />
                    )}
                </div>
            </div>
        </div>
    );
}
