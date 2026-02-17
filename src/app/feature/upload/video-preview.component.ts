import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges } from '@angular/core';

@Component({
  selector: 'app-video-preview',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './video-preview.component.html',
  styleUrls: ['./video-preview.component.scss']
})
export class VideoPreviewComponent implements OnChanges {

  @Input() file!: File;

  videoUrl!: string;
  metadata: any = null;

  ngOnChanges() {
    if (this.file) {
      this.videoUrl = URL.createObjectURL(this.file);
      this.extractMetadata();
    }
  }

  extractMetadata() {
    const video = document.createElement('video');
    video.preload = 'metadata';
    video.src = this.videoUrl;

    video.onloadedmetadata = () => {
      const aspectRatio = (video.videoWidth / video.videoHeight).toFixed(2);

      this.metadata = {
        duration: video.duration.toFixed(2),
        width: video.videoWidth,
        height: video.videoHeight,
        size: (this.file.size / 1024 / 1024).toFixed(2) + ' MB',
        type: this.file.type,
        aspectRatio: aspectRatio
      };
    };
  }
}
