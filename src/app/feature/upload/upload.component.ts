import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { VideoPreviewComponent } from './video-preview.component';

@Component({
  selector: 'app-upload',
  standalone: true,
  imports: [CommonModule, VideoPreviewComponent],
  templateUrl: './upload.component.html',
  styleUrls: ['./upload.component.scss']
})
export class UploadComponent {

 selectedFile: File | null = null;
  errorMessage: string = '';
  isDragging: boolean = false;

  currentStep: 'upload' | 'preview' = 'upload';

  maxFileSize = 300 * 1024 * 1024;

  allowedTypes = [
    'video/mp4',
    'video/webm',
    'video/quicktime'
  ];

  /* ==========================
      FILE HANDLING
  ========================== */

  onFileSelected(event: any) {
    const file = event.target.files[0];
    this.validateFile(file);
  }

  onDragOver(event: DragEvent) {
    event.preventDefault();
    this.isDragging = true;
  }

  onDragLeave() {
    this.isDragging = false;
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    this.isDragging = false;
    const file = event.dataTransfer?.files[0];
    this.validateFile(file);
  }

  validateFile(file: File | undefined) {
    this.errorMessage = '';
    this.selectedFile = null;

    if (!file) return;

    if (!this.allowedTypes.includes(file.type)) {
      this.errorMessage = 'Only MP4, MOV, and WEBM formats are supported.';
      return;
    }

    if (file.size > this.maxFileSize) {
      this.errorMessage = 'File exceeds 200MB limit.';
      return;
    }

    this.selectedFile = file;
  }

  /* ==========================
      STEP CONTROL
  ========================== */

  goToPreview() {
    if (!this.selectedFile) return;
    this.currentStep = 'preview';
  }

  goBack() {
    this.currentStep = 'upload';
  }
}
