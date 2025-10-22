import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-header-pourshir',
  templateUrl: './header-pourshir.component.html',
  styleUrl: './header-pourshir.component.css',
})
export class HeaderPourshirComponent {
  @Input() pourshirMyData: any;
}
