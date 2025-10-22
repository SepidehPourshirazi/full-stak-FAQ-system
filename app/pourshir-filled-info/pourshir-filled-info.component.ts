// src/app/pourshir-filled-info/pourshir-filled-info.component.ts
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pourshir-filled-info',
  templateUrl: './pourshir-filled-info.component.html',
  styleUrls: ['./pourshir-filled-info.component.css'],
})
export class PourshirFilledInfoComponent implements OnInit {
  formData: any;

  constructor(private router: Router) {}

  ngOnInit(): void {
    const data = localStorage.getItem('admissionFormData');
    this.formData = data ? JSON.parse(data) : null;
  }

  goBack(): void {
    this.router.navigate(['']);
  }
}
