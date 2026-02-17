import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-landing',
  imports: [RouterLink, CommonModule],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.scss'
})
export class LandingComponent implements OnInit {
  typedText = '';
  isTyping = true;
  private fullText = 'Viral Shorts';
  private typingSpeed = 100; // milliseconds per character
  private cursorBlinkSpeed = 530; // milliseconds
  private charIndex = 0;

  ngOnInit() {
    this.startTypingAnimation();
  }

  private startTypingAnimation() {
    const type = () => {
      if (this.charIndex < this.fullText.length) {
        this.typedText += this.fullText.charAt(this.charIndex);
        this.charIndex++;
        setTimeout(type, this.typingSpeed);
      } else {
        this.isTyping = false;
      }
    };

    setTimeout(type, 500); // Start typing after delay
  }
}
