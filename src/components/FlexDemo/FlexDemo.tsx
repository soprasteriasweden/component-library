import React from 'react';
import { ButtonType, CustomButton } from '../CustomButton/CustomButton';
import { CustomDatePicker, Dropdown, Form, TextInput } from '../..';
import { IListItem } from '../../models/IFormInput';

const dropdownItems: IListItem[] = [
    { value: 'item1', text: 'Item 1' },
    { value: 'item2', text: 'Item 2' },
    { value: 'item3', text: 'Item 3' },
];

export default function FlexDemo() {
    return (
        <>
            <div className="container">
                <h2>Bootstrap flex grid</h2>

                <h3 className="h5 mt-4">Regular row</h3>
                <div className="row flex-row bg-light border">
                    <div className="col-4"><div className="p-3 bg-light border">Column 1</div></div>
                    <div className="col-4"><div className="p-3 bg-light border">Column 2</div></div>
                    <div className="col-4"><div className="p-3 bg-light border">Column 3</div></div>
                </div>

                <h3 className="h5 mt-4">Reversed row</h3>
                <div className="row flex-row-reverse bg-light border">
                    <div className="col-4"><div className="p-3 bg-light border">Column 1</div></div>
                    <div className="col-4"><div className="p-3 bg-light border">Column 2</div></div>
                    <div className="col-4"><div className="p-3 bg-light border">Column 3</div></div>
                </div>

                <h3 className="h5 mt-4">Normal row with offset</h3>
                <div className="row flex-row bg-light border" >
                    <div className="col-4 offset-4"><div className="p-3 bg-light border">Column 1</div></div>
                    <div className="col-4"><div className="p-3 bg-light border">Column 2</div></div>
                </div>

                <h3 className="h5 mt-4">Regular row align-start (default)</h3>
                <div className="row flex-row bg-light border" style={{ minHeight: '100px' }}>
                    <div className="col-4"><div className="p-3 bg-light border">Column 1</div></div>
                    <div className="col-4"><div className="p-3 bg-light border">Column 2</div></div>
                    <div className="col-4"><div className="p-3 bg-light border">Column 3</div></div>
                </div>


                <h3 className="h5 mt-4">Justified and aligned row space around</h3>
                <div className="row justify-content-around align-items-center bg-light border" style={{ minHeight: '100px' }}>
                    <div className="col-3"><div className="p-3 bg-white border">Column 1</div></div>
                    <div className="col-3"><div className="p-3 bg-white border">Column 2</div></div>
                    <div className="col-3"><div className="p-3 bg-white border">Column 3</div></div>
                </div>

                <h3 className="h5 mt-4">Justified and aligned row space between</h3>
                <div className="row justify-content-between align-items-center bg-light border" style={{ minHeight: '100px' }}>
                    <div className="col-3"><div className="p-3 bg-white border">Column 1</div></div>
                    <div className="col-3"><div className="p-3 bg-white border">Column 2</div></div>
                    <div className="col-3"><div className="p-3 bg-white border">Column 3</div></div>
                </div>

                <h3 className="h5 mt-4">Centered row stretched</h3>
                <div className="row align-items-stretch justify-content-center bg-light border" style={{ minHeight: '100px' }}>
                    <div className="col-3"><div className="p-3 bg-white border h-100">Column 1</div></div>
                    <div className="col-3"><div className="p-3 bg-white border h-100">Column 2</div></div>
                    <div className="col-3"><div className="p-3 bg-white border h-100">Column 3</div></div>
                </div>

                <h3 className="h5 mt-4">Row flex wrap (default)</h3>
                <div className="row justify-content-between align-items-center bg-light border " style={{ minHeight: '100px' }}>
                    <div className="col-3 w-50"><div className="p-3 m-1 bg-white border">Column 1</div></div>
                    <div className="col-3 w-50"><div className="p-3 m-1 bg-white border">Column 2</div></div>
                    <div className="col-3 w-50"><div className="p-3 m-1 bg-white border">Column 3</div></div>
                </div>

                <h3 className="h5 mt-4">Row flex nowrap</h3>
                <div className="row flex-nowrap justify-content-between align-items-center bg-light border" style={{ minHeight: '100px' }}>
                    <div className="col-3 w-50"><div className="p-3 bg-white border">Column 1</div></div>
                    <div className="col-3 w-50"><div className="p-3 bg-white border">Column 2</div></div>
                    <div className="col-3 w-50"><div className="p-3 bg-white border">Column 3</div></div>
                </div>



                <h3 className="h5 mt-4">rows example with components</h3>
                <Form onSubmit={(e) => e.preventDefault()}>
                    <div className="d-flex flex-column gap-1 bg-light p-2">
                        <div className="row">
                            <div className="col-lg-6 col-md-12">
                                <TextInput name="firstName" label="Förnamn" placeholder="Ange förnamn" inlineLabel />
                            </div>
                            <div className="col-lg-6 col-md-12">
                                <TextInput name="lastName" label="Efternamn" placeholder="Ange efternamn" inlineLabel />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-6 col-md-12">
                                <Dropdown name="example.dropdown" label="Dropdown" items={dropdownItems} getItemLabel={(item) => item.text} placeholder="Välj från listan" inlineLabel />
                            </div>
                            <div className="col-lg-6 col-md-12">
                                <CustomDatePicker name="startDate" label="Startdatum" inlineLabel />
                            </div>
                        </div>
                        <div className="row flex-row-reverse">
                            <div className="d-flex col justify-content-end gap-2 border">
                                <CustomButton buttonType={ButtonType.create}>save</CustomButton>
                                <CustomButton buttonType={ButtonType.warning}>clear</CustomButton>
                                <CustomButton buttonType={ButtonType.excelOutline}>Export</CustomButton>
                            </div>
                        </div>
                    </div>
                </Form>
            </div>
        </>
    );
}
