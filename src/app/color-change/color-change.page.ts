import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-color-change',
  templateUrl: 'color-change.page.html',
  styleUrls: ['color-change.page.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, RouterLink],
})
export class ColorChangePage {
  red: number = 26;
  green: number = 115;
  blue: number = 232;

  btnColor: string = 'rgb(26, 115, 232)';
  bgColor: string = '#f0f4f8';

  get previewColor(): string {
    return `rgb(${this.red}, ${this.green}, ${this.blue})`;
  }

  applyButtonColor() {
    this.btnColor = this.previewColor;
  }

  applyBgColor() {
    this.bgColor = this.previewColor;
  }
}
