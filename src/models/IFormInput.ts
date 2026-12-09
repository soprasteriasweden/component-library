import { Accept } from "react-dropzone";

export interface IFormInputBase {
    name: string;
    disabled?: boolean;
    className?: string;
    label: string;
    defaultValue?: string;
    tooltipDescription?: string;
}

export interface IFormInputBaseWithValidation extends IFormInputBase, IFormInputValidation, IInputPosition {
    placeholder?: string;
}

export interface IHsaIdInput extends IFormInputBaseWithValidation, IColumnPlacement {

}

export interface IPersonalIdentityInput extends IFormInputBaseWithValidation, IColumnPlacement {

}

export interface IEmailInput extends IFormInputBaseWithValidation, IColumnPlacement {

}

export interface ITextInput extends IFormInputBaseWithValidation, IFormInputBase, IFormInputValidation, IInputPosition, IPlainInput, IColumnPlacement {
}

export interface IZipCodeInput extends IFormInputBaseWithValidation, IColumnPlacement {

}

export interface IPhoneNumberInput extends IFormInputBaseWithValidation, IColumnPlacement {
    
}

export interface INameInput extends IFormInputBaseWithValidation, IColumnPlacement {
    
}

export interface INumberInput extends IFormInputBaseWithValidation, IPlainInput, IColumnPlacement {
    maxValue?: number;
    minValue?: number;
}

export interface IDatePicker extends IFormInputBase, IFormInputValidation, IInputPosition, IColumnPlacement {
    value?: Date;
    max?: Date;
    min?:Date;
    onChange?: (val: Date | null) => void;
}

export interface IDatePickerRange extends IDatePicker {
    nameSecondary: string;
    labelSecondary?: string;
    valueSecondary?: Date;
    requiredFrom?: boolean;
    requiredTo?: boolean;
    disabledFrom?: boolean;
    disabledTo?: boolean;
    minSecondary?: Date;
    onChangeFrom?: (val: Date | null) => void;
    onChangeTo?: (val: Date | null) => void;
    tooltipDescription?: string;
}

export interface ISelect extends IFormInputBase, IFormInputBaseWithValidation, IColumnPlacement {
    options: IListItem[];
    selectedValue?: string;
    onChange?: (val: string) => void;
    isLoading?: boolean;
    isClearable?: boolean;
}

export interface IDropDownOption {
    value: string;
    label: string;
    selected?: boolean;
}

export interface IDropdown extends IFormInputBase, IFormInputBaseWithValidation, IColumnPlacement {
    items: any[] | undefined;
    label: string;
    isLoading?: boolean;
    onValueChange?: (newValue: string) => void;
    useFixedListItemHeight?: boolean;
    isClearable?: boolean;
    resetValue?: boolean;
    clearValueIfNoInitalValue?: boolean;
    errorMessage?: string;
    noOptionsMessage?: string;
    getItemLabel: (item: any) => string; 
}

export interface IPrimarySelect extends IFormInputBase, IFormInputBaseWithValidation, IColumnPlacement {
    options: IListItem[];
    onChange?: (val: string) => void;
    isClearable?: boolean;
}

export interface ISecondarySelect extends IFormInputBase, IFormInputBaseWithValidation, IColumnPlacement {
    options: IListItem[];
    onChange?: (val: string) => void;
    isClearable?: boolean;
}

export interface ISelectGroup extends IColumnPlacement {
    primaryOptions: IListItem[];
    secondaryOptions: IListItem[];
    setPrimaryValue: React.Dispatch<React.SetStateAction<string | undefined>>;
    setSecondaryValue: React.Dispatch<React.SetStateAction<string | undefined>>;
    primaryDefaultValue?: string;
    secondaryDefaultValue?: string;
    primaryLabel: string;
    secondaryLabel: string;
    primaryName: string;
    secondaryName: string;
    primaryPlaceholder?: string;
    secondaryPlaceholder?: string;
    disabled?: boolean;
    required?: boolean;
    isClearable?: boolean;
    shouldEnableSecondary?: (val: string) => boolean;
}

export interface IMultiSelect extends IColumnPlacement {
    label: string;
    values: IListItem[];
    defaultValue?: string | string[];
    name: string;
    onValueChange?: (selectedValue?: string | string[]) => void;
    isLoading?: boolean;
    isMultiple?: boolean;
    required?: boolean;
    requiredValidationMessage?: string;
    placeholder?: string;
    disabled?: boolean;
    isClearable?: boolean;
    resetValue?: boolean;
    tooltipDescription?: string;
}

export interface IUnorderedList extends IColumnPlacement {
    textRows: string[];
    name: string;
    label: string;
    inlineLabel: boolean;
    className?: string;
}

export interface IFileUpload extends IFormInputBaseWithValidation, IFormInputValidation, IColumnPlacement {
    multiple?: boolean;
    allowedFileTypes?: string[] | Accept;
    maxSizeBytes?: number;
    initialFiles?: File[];
    documentType?: IDocumentType;
    numOfFiles?: (num: number) => void;
    maxFiles?: number;
    disableDropzoneOnSelect?: boolean
}

export interface IDocumentType {
    documentTypes: IListItem[];
    documentTypesName: string;
}

export interface ITextarea extends IFormInputBaseWithValidation, IPlainInput, IColumnPlacement {
    rows?: number;
    onChange?: (val: string) => void;
}

export interface ILinkArray {
    disabled?: boolean;
    name: string;
}

export interface ILinkItem {
    url: string;
    description?: string;
    entityId?: string;
}

export interface ICheckbox extends IFormInputBaseWithValidation, IColumnPlacement {
    checked?: boolean;
    value: string;
    id?: string;
    onChange?: (isChecked: boolean) => void;
    withColumn?: boolean;
    tooltipDescription?: string;
}

export interface ICheckboxList extends IColumnPlacement {
    initialCheckboxes: ICheckbox[];
    toggleAll?: boolean;
    toggleAllLabel?: string;
    name: string;
}

export interface ICheckboxListItem {
    id: number;
    name: string;
    description: string;
    invalidCombinationIds: string[];
}

export interface IConditionalCheckboxList extends IColumnPlacement {
    items: ICheckboxListItem[];
    existingItemIds: number[] | undefined;
    name: string;
    required: boolean;
    label: string;
    onSelect?: (selectedIds: string[]) => void;
}

export interface IInputPosition {
    inlineLabel?: boolean;
}

export interface IFormInputValidation {
    required?: boolean;
    requiredValidationMessage?: string;
    pattern?: RegExp;
    patternValidationMessage?: string;
}

export interface IListItem {
    value: string;
    text: string;
    disabled?: boolean;
    informationText?: string;
}

export interface IBooleanListItem {
    value: string;
    text: string;
    required?: boolean;
    informationText?: string;
    answer?: boolean;
}

export interface IPlainInput {
    readonly?: boolean;
    minLength?: number;
    maxLength?: number;
}

export interface IColumnPlacement {
    labelCol?:number;
    inputCol?:number;
}

export interface IFormLink extends IColumnPlacement, IInputPosition {
    label: string;
    linkText: string;
    name: string;
    to: string;
    className?: string | undefined;
    onClick?: (event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => void;
    optionalText?: string;
}

export interface IBooleanQuestionGroup extends IFormInputBaseWithValidation, IColumnPlacement {
    labelExplanation?: string;
    options: IBooleanListItem[];
    readonly?: boolean;
}