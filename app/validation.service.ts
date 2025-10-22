// src/app/validation.service.ts
import { Injectable } from '@angular/core';
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

@Injectable({
  providedIn: 'root',
})
export class ValidationService {
  constructor() {}

  validateDate(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const selectedDate = control.value;
      if (!selectedDate) {
        return { required: true };
      }
      const date = new Date(selectedDate);
      if (isNaN(date.getTime())) {
        return { invalidDate: true };
      }
      const today = new Date();
      if (date >= today) {
        return { futureDate: true };
      }
      return null;
    };
  }

  validateEmail(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const email = control.value;
      if (!email) {
        return { required: true };
      }
      const emailPattern = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/;
      return emailPattern.test(email) ? null : { invalidEmail: true };
    };
  }
}
