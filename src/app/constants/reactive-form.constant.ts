export const FORMS_DATA = {

    studentForm: [
        {
            key: 'name',
            label: 'Name',
            type: 'text',
            placeholder: 'Enter your name',
            validators: [
                { type: 'required' },
                { type: 'minLength', value: 3 }
            ]
        },
        {
            key: 'email',
            label: 'Email',
            type: 'email',
            placeholder: 'Enter your email',
            validators: [
                { type: 'required' },
                { type: 'email' }
            ]
        },
        {
            key: 'age',
            label: 'Age',
            type: 'number',
            placeholder: 'Enter your age',
            validators: [
                { type: 'required' },
                { type: 'minLength', value: 2 },
                { type: 'min', value: 18 }
            ]
        },
        {
            key: 'city',
            label: 'City',
            type: 'select',
            options: ['Bangalore', 'Mumbai', 'Delhi', 'Chennai'],
            placeholder: 'Enter your city',
            validators: [
                { type: 'required' }
            ]
        },
        {
            key: 'state',
            label: 'State',
            type: 'select',
            options: ['Karnataka', 'Maharashtra', 'Delhi', 'Tamil Nadu'],
            placeholder: 'Enter your state',
            validators: [
                { type: 'required' }
            ]
        },
        {
            key: 'country',
            label: 'Country',
            type: 'select',
            options: ['India', 'USA', 'UK', 'Australia'],
            placeholder: 'Enter your country',
            validators: [
                { type: 'required' }
            ]
        },
        {
            key: 'gender',
            label: 'Gender',
            type: 'radio',
            options: ['Male', 'Female', 'Other'],
            validators: [
                { type: 'required' }
            ]
        },
        {
            key: 'isActive',
            label: 'Is Active',
            type: 'checkbox',
        }
    ],

};

export interface FormField {
    key: string;
    label: string;
    type: 'text' | 'number' | 'email' | 'select' | 'radio' | 'checkbox' | 'textarea' | 'date' | 'password' | 'tel' | 'url' | 'time' | 'color';
    placeholder?: string;
    options?: string[];
    validators?: string[];
}