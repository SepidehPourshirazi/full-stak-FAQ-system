import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ValidationService } from '../validation.service';

@Component({
  selector: 'app-pourshir-admission-form',
  templateUrl: './pourshir-admission-form.component.html',
  styleUrls: ['./pourshir-admission-form.component.css'],
})
export class PourshirAdmissionFormComponent implements OnInit {
  admissionForm: FormGroup;
  departmentList: string[] = [
    'Faculty of Animation, Art & Design (FAAD)',
    'Faculty of Applied Health & Community Studies (FAHCS)',
    'Faculty of Applied Science & Technology (FAST)',
    'Faculty of Humanities & Social Science (FHASS)',
    'Pilon School of Business (PSB)',
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private validationService: ValidationService
  ) {
    this.admissionForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      birthDate: ['', Validators.required],

      email: [
        '',
        [Validators.required, this.validationService.validateEmail()],
      ],
      contactNumber: [''],
      campus: [''],
      department: ['', Validators.required],
    });
  }

  ngOnInit(): void {}

  onSubmit(): void {
    if (this.admissionForm.valid) {
      localStorage.setItem(
        'admissionData',
        JSON.stringify(this.admissionForm.value)
      );
      this.router.navigateByUrl('/submit');
    }
  }

  get firstName() {
    return this.admissionForm.get('firstName')!;
  }
  get lastName() {
    return this.admissionForm.get('lastName')!;
  }
  get birthDate() {
    return this.admissionForm.get('birthDate')!;
  }
  get email() {
    return this.admissionForm.get('email')!;
  }
  get contactNumber() {
    return this.admissionForm.get('contactNumber')!;
  }
  get campus() {
    return this.admissionForm.get('campus')!;
  }
  get department() {
    return this.admissionForm.get('department')!;
  }
}
