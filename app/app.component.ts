import { Component } from '@angular/core';
import { FinalExam } from './pourshirClass';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'pourshirFinalExam';
  pourshirPersonal: FinalExam = {
    LASTpourshir: 'Pourshirazi',
    FIRSTpourshir: 'Sepideh',
    EMAILpourshir: 'pourshir@sheridancollege.ca',
    PROGRAMNAMEpourshir: 'Mobile Web-Base Application Development',
    LOGINpourshir: 'pourshir',
  };
}
