import { NgModule } from '@angular/core';
import {
  BrowserModule,
  provideClientHydration,
} from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from './modules/material-ui.module';
import { HttpClientModule } from '@angular/common/http';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatRadioModule } from '@angular/material/radio';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatGridListModule } from '@angular/material/grid-list';
import { HeaderPourshirComponent } from './header-pourshir/header-pourshir.component';
import { FooterPourshirComponent } from './footer-pourshir/footer-pourshir.component';
import { PourshirAdmissionFormComponent } from './pourshir-admission-form/pourshir-admission-form.component';
import { PourshirFilledInfoComponent } from './pourshir-filled-info/pourshir-filled-info.component';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', component: PourshirAdmissionFormComponent },
  { path: 'submit', component: PourshirFilledInfoComponent },
];
@NgModule({
  declarations: [
    AppComponent,
    HeaderPourshirComponent,
    FooterPourshirComponent,
    PourshirAdmissionFormComponent,
    PourshirFilledInfoComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    MaterialModule,
    HttpClientModule,
    MatInputModule,
    MatSelectModule,
    MatRadioModule,
    MatCheckboxModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    BrowserAnimationsModule,
    MatFormFieldModule,
    MatGridListModule,
    RouterModule.forRoot(routes),
  ],
  providers: [provideClientHydration(), provideAnimationsAsync()],
  bootstrap: [AppComponent],
})
export class AppModule {}
