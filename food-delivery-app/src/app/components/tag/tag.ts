import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-tag',
  templateUrl: './tag.html',
})
export class Tag {
  label = input.required<string>();

  // Any Bootstrap theme color name
  color = input('secondary');
}
