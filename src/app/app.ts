import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, NgIf, NgFor],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  step = 1;

  noLeft = 220;
  noTop = 45;

  date = '';
  time = '';
  selectedType = '';

  dateTypes = [
    { icon: '🎮', name: 'đi chơi game' },
    { icon: '🍣', name: 'ăn sushi' },
    { icon: '🧋', name: 'đi bida' },
    { icon: '🍽️', name: 'đi ăn tối' },
    { icon: '🎬', name: 'đi xem phim' },
    { icon: '🧺', name: 'trà sữa' },
    { icon: '☕', name: 'đi cafe' },
    { icon: '🍦', name: 'ăn kem' },
    { icon: '🎶', name: 'dạo phố nà' }
  ];

  moveNoButton() {
    const areaWidth = 330;
    const areaHeight = 130;

    const buttonWidth = 80;
    const buttonHeight = 40;

    this.noLeft = Math.floor(Math.random() * (areaWidth - buttonWidth));
    this.noTop = Math.floor(Math.random() * (areaHeight - buttonHeight));
  }

  sayYes() {
    this.step = 2;
  }

  selectType(type: string) {
    this.selectedType = type;
  }

  lockDate() {
    if (!this.date || !this.time || !this.selectedType) {
      alert('Pick day, time and date type first 😤');
      return;
    }

    this.step = 3;
  }

  reset() {
    this.step = 1;
    this.date = '';
    this.time = '';
    this.selectedType = '';
    this.noLeft = 220;
    this.noTop = 45;
  }
}