# Changelog

## v2.0.67
No props or visual appearance have changed.
* `MultiSelect`: The label is now connected to the input, so screen readers announce the field name and clicking the label focuses the field. When the required validation fails, the input is marked as invalid and refers to the error message.
* `DatePickerRange`: When a single label describes the range (no `labelSecondary`), the two inputs now get the names "&lt;label&gt; startdatum" and "&lt;label&gt; slutdatum". Previously the second input had no name.
* `PaginationNavigation`: The current page is marked with `aria-current="page"`, and the `<<` and `>>` buttons are named "Föregående 10 sidor" and "Nästa 10 sidor".

## v2.0.66
* Added TableDeleteCell and stories

## v2.0.65
* Added transparent layout of SectionCard + stories
* Added a edit button style without outline + story

## v2.0.64
* Added a link to the change log from the readme file for easier access

## v2.0.63
* Set zIndex: 1000 in the shared SelectStyles because the open dropdown menu has react-select's default z-index: 1. The active tab in TabView is positioned with z-index: 1, and it comes later in the page. It therefore paints on top of the menu.
* `DatePickerRange`: Set both calendar popups to `z-index: 1000` so they appear above positioned elements such as active tabs.

## v2.0.62
* Added a pipeline for automatic deployment of branch `release-v2.0.0` after successfully merging a PR

## v2.0.61
* Add `CustomConfirmationModal` that can serve as a delete or basic confirmation modal. It takes `ButtonType` and `SubmitText` to determine the style of the button and the button text
 
## v2.0.60
* `TabView`: New accessible tab component with keyboard navigation (arrow keys, Home, End). Works controlled (`activeTabId`/`onTabChange`) or uncontrolled, keeps inactive panels mounted by default so form fields keep their values, and tabs can be marked `invalid`, `disabled` or show a `badge`. Unlike `Tabs`.
* `SectionCard`: New titled section with an optional description, actions, `nested` style, `invalid` state and `collapsible` behaviour.
* `DescriptionList`: New label/value list for read-only details with an empty-value fallback and a configurable label width.
* `TagList`: New list of pill shaped tags for presenting several values, for example residence types.

## v2.0.59
* Dropdown: The field now clears when it becomes disabled, and option selection is matched by value to keep the selected state consistent.

## v2.0.58
* TextInput and DatePickerRange: Match inline label sizing to the small inputs using Bootstrap's `col-form-label-sm`, keeping labels aligned before and after validation. Stacked labels and readonly TextInput layouts are unchanged.
* MultiSelect: Added optional `requiredValidationMessage` prop to override the default required message ("Välj minst ett värde"). Existing implementations remain unaffected.
* MultiSelect: The field is now revalidated when the selection changes after the form has been submitted, so the required message disappears as soon as a value is selected (and reappears if it is cleared). Validation is still not shown before the first submit, and resetting via `resetValue` or the clear-form button does not trigger validation.

## v2.0.57
* add optional text support to FormLink and HyperLink components

## v2.0.56
* `.card-header` styling is now updated for better centring of children

## v2.0.55
* `CustomSubmitButton` is now a wrapper around `CustomButton` and shares its styling, icons, tooltip and loading state.
* `CustomButton`: Added `type` prop (defaults to `"button"`), renders `children` when provided, `buttonText` is now optional and tooltips support HTML.
* `ButtonType`: Added `primary`, `link` and `search`.
* `CustomSubmitButtonType` is deprecated in favor of `ButtonType` but still works.
* new button type `excelOutline` 

## v2.0.54 
* Added `disabled` to `ClearButton`
* Changed design for alternative excel button 

## v2.0.53 
* CustomButton: Added tooltip placement

## v2.0.52
* DatePickerRange: Added optional `onChangeFrom` and `onChangeTo` callbacks to notify parent components when the respective date changes or is cleared. Each callback receives a Date object or null. Existing implementations remain unaffected.

## v2.0.51
* Added alternative excel button 

## v2.0.49
* LinkArray's add button now uses the small button size to match other buttons.
* `ContentCard` is a card for content with a title date, message and optional attachments (downloadable documents and links).
* Labels, icons, date and file size formatting are provided by the consumer through props.
* Colors can be set with the `colors` prop or the `--content-card-*` css variables.
* Storybook stories for `ContentCard`.

## v2.0.48
* Added optional `groupLabel` prop that wraps the array in a `fieldset` with an accessible, bold `legend`. The legend inherits the surrounding font size instead of Bootstrap's default legend size. 
* Rendering is unchanged when the prop is omitted. 
* Added a `WithGroupLabel` story.

## v2.0.47
* Added optional `stripedRows` prop to Table, defaulting to `true`
* Fixed Table hover and focus highlighting to respect `hoverableRows`
* Added Table stories for hoverable and striped rows

## v2.0.46
* DatePickerRange: added optional `labelSecondary` prop. When set, the from and to dates get their own labels, and the required asterisk is shown beside the corresponding date (`requiredFrom` marks the first, `requiredTo` the second). Without `labelSecondary`, the component behaves as before.

## v2.0.45
* DatePickerRange now revalidates each field when a date is selected or cleared, so required-field errors reflect the current value.
* DatePickerRange calendars now stay visible inside overflow-clipped containers, and the range separator stays aligned beside validation messages.
* Fixed LinkArray removal using React Hook Form's field-array API. Submitted arrays now contain only remaining rows in order, including an empty array when all rows are removed; removed validation errors are cleared. Props are unchanged, and consumers can submit form values directly instead of reading links from the DOM.
* LinkArray input names and IDs now use dot paths (for example, `links.0.url`) so validation messages work with the shared nested-error lookup.
* Added a LinkArray Storybook story.
* HiddenInput now accepts string or numeric values, fixing numeric LinkArray IDs without changing form registration or submission behavior.
* FileUpload's `allowedFileTypes` now accepts React Dropzone `Accept` objects with file extensions, while preserving the existing `string[]` format.
* Added optional `homeLink` and `menuItems` props to MainNavigation. They render the Bootstrap navbar home link, collapse toggle and dropdowns, so consumers no longer need to supply that markup as `children`. `children` still works as before.
* Added MainNavigation stories
* Fixed typo in MainNavigation props interface name
* CheckboxList now uses the `checked` prop of `initialCheckboxes` as the initially selected values, e.g. when editing existing data
* Added CheckboxList story with initially checked checkboxes
* Improved Checkbox alignment and spacing.

## v2.0.44
* Removed `margin-top: 50px` from class `.navigation-container` for `MainNavigation.tsx`  

## v2.0.43
* Added TableLinkCell to be used in table. It uses the HyperLink-component for external and internal links. Use onClick to trigger functions, e.g. opening a modal.
* Added TableLink stories for external link, internal link, onClick.
* Added CustomNavLink to use logos with navlinks
* Added CustomNavLink stories
* Changed `opacity: 0.7` for class `.top-right-information`

## v2.0.42
* Added optional `tooltipDescription` prop to MultiSelect using the shared `InputIconTooltip` component
* Added a MultiSelect story with a tooltip

## v2.0.41
* Added `Tooltip` component with `title` (HTML supported), `placement`, `customClass` and `trigger` (defaults to `hover focus`)
* Added Tooltip stories, including a `trigger` control
* Refactored `TooltipItem` and `InputIconTooltip` to use the shared `Tooltip` component instead of their own Bootstrap tooltip setup
* Added optional `showHyphen` prop to `TooltipItem`
* Changed `showDisc` in `TooltipItem` to render a bullet (•) instead of a hyphen; use `showHyphen` for the previous look
* Added `WithHyphen` story and `showHyphen` control for `TooltipItem`
* Rebuilt `dist` output for the Tooltip, `TooltipItem` and `InputIconTooltip` components

## v2.0.40
* Added optional `dismissible` prop to AlertMessage, defaulting to `true`
* Setting `dismissible` to `false` hides the dismiss button for inline and top-of-page alerts without changing auto-dismiss timing controlled by `alwaysShow`
* Applied dismiss-button styling to both inline and top-of-page alerts
* Added non-dismissible AlertMessage stories for top-of-page, inline, and always-show alerts

## v2.0.39
* Fixed form fields rendering without a `react-hook-form` context
* Preserved validation and change handling when form context is available
* Added standalone Storybook stories for Checkbox, Select, TextInput, and Textarea
* Added form-backed Default and Readonly stories for Textarea

## v2.0.38
* Added support for external links using `href` in HyperLink
* Added `openInNewTab` support for internal and external links with its own icon in HyperLink
* Added `disabled` attribute for HyperLink
* Updated HyperLink stories

## v2.0.37
* Added a search CustomSubmitButton using `btn-outline-secondary btn-search` with a search icon
* Added Storybook stories for CustomSubmitButton, with default, alternative, and search
* Organized CustomSubmitButton in its own component folder and updated the imports

## v2.0.36
* Added component HyperLink for links with optional icon
* Added stories for HyperLink and FormLink

## v2.0.35
* Hides annoying 'Laddar...' for SpinnerWrapper.
* Fixed bug in SpinnerWrapper that caused it to always show the spinner with SpinnerSize.large
* Added stories for both SpinnerWrapper and InputSpinnerWrapper

## v2.0.34
* Changed default value of `hideCloseButton` to `true` so the close (x) button is now hidden by default in Modal

## v2.0.33
* Bugfix: Fixed DatePickerRange layout

## v2.0.32
* Bugfix: Restored page scrolling after closing modal

## v2.0.31
* Show/hide bug in Modal

## v2.0.30
* Added hideCloseButton property for Modal

## v2.0.29
* Reset state on Modal when closing

## v2.0.28
* Added mounted gate to Modal

## v2.0.27
* Added "disableDropzoneOnSelect" property to FileUpload to disable the dropzone when a single file has been selected

## v2.0.26
* Refactored FileUpload, removed jQuery

## v2.0.25
* Added "answer" to IBooleanListItem and "readonly" to BooleanQuestionGroup for readonly display

## v2.0.24
* Bugfix Modal..

## v2.0.23
* Simplified Modal

## v2.0.22
* Added onSuccess event in Modal

## v2.0.21
* Fixed render bug in Modal

## v2.0.20
* Fixed render bug in Modal

## v2.0.19
* Fixed render bug in Modal

## v2.0.18
* Refactored Modal component to make it more flexible to use

## v2.0.17
* Fixed render bug in AlertMessage

## v2.0.16
* Added max-height and overflow-y to modal-dialog-scrollable to fix scrollbar issue in scrollable modal

## v2.0.15
* Fixed bug in BooleanQuestionGroup

## v2.0.14
* Fixed bug in BooleanQuestionGroup

## v2.0.13
* Added component BooleanQuestionGroup

## v2.0.12
* Fixed bug in InputSpinnerWrapper

## v2.0.11
* Fixed bug in CustomButton when loading

## v2.0.10
* Fixed default value bug in Select-component

## v2.0.9
* Fixed default value bug in Select-component

## v2.0.8
* Fixed bug when clearing the Select-component

## v2.0.7
* Fixed bug when clearing the Select-component

## v2.0.6
* Only run onClick for close modal if provided

## v2.0.5
* Added a closeModal event to the Modal-component so that the bootstrap built-in close modal press will also call that event

## v2.0.4
* Bugfixes regarding migration from Bootstrap 4 to Bootstrap 5

## v2.0.3
* Introduced bootstrap v5.3.3

## v.2.0.2
* Small css changes

## v2.0.1
* @import is depracated

## v2.0.0
* Component library now supports React 18!

## v.1.0.66
* Fix that error message not showing on NameInput component

## v.1.0.65
* Potential fix by updating regex in js file NameInput

## v.1.0.64
* Add a name input component with validation only allowing letters to be used in input field

## v.1.0.63
* Fix bug for HSA-ID in js-file

## v.1.0.62
* Fix HSA-ID component onChange event for capitalized letters

## v1.0.61
* Add a phone number component with validation

## v1.0.60
* Update HSA-ID component

## v1.0.59
* Fix capitalized letters in HSA-ID

## v1.0.58
* Added support for displaying error message in PersonalIdentityInput using nested name

## v1.0.55
* Added a ZipCode component

## v1.0.54
* Fixed bug in Select component

## v1.0.53
* Fixed bug for selectedValue in Select component

## v1.0.52
* Fixed bug for selectedValue in Select component

## v1.0.51
* Fixed bug for selectedValue in Select component

## v1.0.50
* Fixed bug for selectedValue in Select component

## v1.0.49
* Fixed bug in Select component

## v1.0.48
* Added support for displaying error message in Select using nested name

## v1.0.47
* Added support for displaying error message in CustomDatePicker using nested name

## v1.0.46
* Added tooltip icon support for CustomDatePicker

## v1.0.45
* Added minSecondary for to-date in DatePickerRange for customized minimum date

## v1.0.44
* Added min (minDate), disabledFrom and disabledTo in DatePickerRange

## v1.0.43
* Added support for maxFiles in FileUpload

## v1.0.42
* Updated react-dropzone to version v11.7.1

## v1.0.41
* Fixed unregister bug in MultiSelect

## v1.0.40
* Removed console.log from MultiSelect
 
## v1.0.39
* Fixed validation i MultiSelect when something been selected but then removed

## v1.0.38
* Fixed encoding for HsaIdInput

## v1.0.37
* Added support for validation for nested name for components: Checkbox, DatePickerRange, EmailInput, HsaIdInput, TextInput

## v1.0.36
* Export HsaIdInput component

## v1.0.35
* Added HsaIdInput component.
* Added IColumnPlacement for EmailInput and PersonalIdentityInput

## v1.0.34
* Removed optional close button to Modal

## v1.0.33
* Fixed regex for PersonalIdentityInput to enforce 12-digit Swedish personal and coordination numbers

## v1.0.32
* Added optional close button to Modal

## v1.0.31
* Added IColumnPlacement to DatePickerRange

## v1.0.30
* Added tooltip icon support to DatePickerRange

## v1.0.26
* Changed regexp for PersonalIdentityInput regex to enforce 12-digit Swedish personal and coordination numbers

## v1.0.25
* Made label optional in TextInput

## v1.0.24
* Changed regexp for PersonalIdentityInput

## v1.0.23
* Bugfixes

## v1.0.22
* Added tooltip icon support to TextInput and Select

## v1.0.21
* Minor tweaks in CustomButton

## v1.0.20
* Bugfixes

## v1.0.19
* Added noOptionsMessage to Dropdown component

## v1.0.18
* Added Dropdown component

## v1.0.17
* Bugfixes

## v1.0.16
* Added ConditionalCheckboxList component

## v1.0.15
* Bugfixes

## v1.0.14
* Bugfix: SelectGroup component

## v1.0.13
* Added SelectGroup component

## v1.0.12
* Set index.js to main

## v1.0.11
* Bugfix: Fixed wrong className in UnorderedList component

## v1.0.10
* Added UnorderedList component

## v1.0.9
* Added tooltip support for Checkbox component

## v1.0.8
* [fixed] Added: MultiSelect component

## v1.0.7
* [fixed] Added: MultiSelect component

## v1.0.6
* Added: MultiSelect component

## v1.0.5
* Bugfix: Disc showed up as ?-mark

## v1.0.4
* Bugfix: TooltipItem.style.scss wasn't included

## v1.0.3
* Bugfix: TooltipItem wasn't exported

## v1.0.2
* Changelog is now visible

## v1.0.1
* Added TooltipItem
* Added onChange to FormLink 

## v1.0.0
* Initial version