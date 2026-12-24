import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, ValidatorFn, Validators } from '@angular/forms';
import { FormField, FORMS_DATA } from '../../../constants/reactive-form.constant';

@Component({
  selector: 'app-dynamic-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './dynamic-form.component.html',
  styleUrl: './dynamic-form.component.scss'
})
export class DynamicFormComponent {

  studentForm !: FormGroup;

  studentFormConfig: FormField[] = FORMS_DATA.studentForm as FormField[];

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.buildForm(this.studentFormConfig);
  }

  buildForm(formData: FormField[]) {

    const group: any = {};

    formData.forEach(field => {
      group[field.key] = ['', this.getValidators(field.validators || [])];
    });

    this.studentForm = this.fb.group(group);

  }

  getValidators(validators: any) {
    const validatorFns: any[] = [];

    validators.forEach((validator: any) => {

      switch (validator.type) {
        case 'required':
          validatorFns.push(Validators.required);
          break;
        case 'minLength':
          validatorFns.push(Validators.minLength(validator.value));
          break;
        case 'email':
          validatorFns.push(Validators.email);
          break;
        case 'min':
          validatorFns.push(Validators.min(validator.value));
          break;
      }
    });

    return validatorFns;
  }

  onSubmit() {
    if (this.studentForm.valid) {
      console.log(this.studentForm.value);
    } else {
      console.log(this.studentForm.invalid, "bhai");

      console.log(this.studentForm.get('age')?.invalid, "name errors");

      console.log('Form is invalid');
    }
  }

  getErrorMessage(field: any): string {
    const control = this.studentForm.get(field.key);

    if (!control || !control.errors) {
      return '';
    }

    const errors = control.errors;

    for (const errorKey in errors) {
      switch (errorKey) {

        case 'required':
          return `${field.label} is required`;
          break;

        case 'email':
          return `Invalid email format`;
          break;

        case 'minlength':
          return `${field.label} must be at least ${errors['minlength'].requiredLength} characters`;
          break;

        case 'min':
          return `${field.label} must be at least ${errors['min'].min}`;
          break;

        default:
          return 'Invalid field';
      }
    }

    return '';
  }

}
