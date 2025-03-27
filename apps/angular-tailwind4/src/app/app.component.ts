import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NxWelcomeComponent } from './nx-welcome.component';
import { SharedComponent } from '@angular-tailwind4/shared';
import { CommonUiComponent } from '@angular-tailwind4/common-ui';

@Component({
  imports: [RouterModule, SharedComponent, CommonUiComponent],
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'angular-tailwind4';
}
