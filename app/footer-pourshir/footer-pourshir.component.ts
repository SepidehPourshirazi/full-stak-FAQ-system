import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-footer-pourshir',
  templateUrl: './footer-pourshir.component.html',
  styleUrl: './footer-pourshir.component.css',
})
export class FooterPourshirComponent {
  @Input() pourshirMyData: any;
}
