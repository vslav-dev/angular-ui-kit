import { Component, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'v-button-group',
  template: '<ng-content select="v-button" />',
  styleUrl: './v-button-group.css',
  encapsulation: ViewEncapsulation.None,
  host: { role: 'group' },
})
export class VButtonGroup {}
