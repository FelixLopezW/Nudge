import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

interface CreatorDNA {
  creatorType: string;
  humorStyle: string;
  pacePreference: string;
  voicePatterns: string[];
}

interface SasResponse {
  sasUrl: string;
  blobName: string;
  blobUrl: string;
}

@Component({
  selector: 'app-profiler',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './profiler.component.html',
  styleUrl: './profiler.component.scss',
})
export class ProfilerComponent {
  private http = inject(HttpClient);

  transcript = signal('');
  loading = signal(false);
  error = signal<string | null>(null);
  dna = signal<CreatorDNA | null>(null);
  dragOver = signal(false);
  activeTab = signal<'transcript' | 'upload'>('transcript');

  // Upload state
  uploadProgress = signal<number | null>(null);
  uploadedFile = signal<{ name: string; blobUrl: string } | null>(null);

  onDragOver(e: DragEvent) {
    e.preventDefault();
    this.dragOver.set(true);
  }

  onDragLeave() {
    this.dragOver.set(false);
  }

  onDrop(e: DragEvent) {
    e.preventDefault();
    this.dragOver.set(false);
    const file = e.dataTransfer?.files[0];
    if (file) this.uploadFile(file);
  }

  onFileSelected(e: Event) {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (file) this.uploadFile(file);
  }

  uploadFile(file: File) {
    if (!file.type.startsWith('video/')) {
      this.error.set('Please upload a video file.');
      return;
    }

    this.error.set(null);
    this.uploadProgress.set(0);

    // Step 1: Get a SAS URL from our backend
    this.http
      .post<SasResponse>('http://localhost:3000/api/upload/sas', {
        filename: file.name,
        contentType: file.type,
      })
      .subscribe({
        next: ({ sasUrl, blobUrl }) => {
          // Step 2: Chunked upload directly to Azure
          // Azure has a 256MB single-PUT limit — chunked upload handles any file size
          this.uploadInChunks(file, sasUrl, blobUrl);
        },
        error: () => {
          this.error.set('Could not get upload URL. Make sure you are signed in.');
          this.uploadProgress.set(null);
        },
      });
  }

  async uploadInChunks(file: File, sasUrl: string, blobUrl: string) {
    const CHUNK_SIZE = 4 * 1024 * 1024; // 4MB per block
    const totalChunks = Math.ceil(file.size / CHUNK_SIZE);
    const blockIds: string[] = [];

    // Split sasUrl into base + query so we can append comp params
    const [baseUrl, sasParams] = sasUrl.split('?');

    try {
      for (let i = 0; i < totalChunks; i++) {
        const start = i * CHUNK_SIZE;
        const chunk = file.slice(start, start + CHUNK_SIZE);

        // Block ID must be base64, same length for all blocks
        const blockId = btoa(String(i).padStart(6, '0'));
        blockIds.push(blockId);

        const res = await fetch(
          `${baseUrl}?${sasParams}&comp=block&blockid=${encodeURIComponent(blockId)}`,
          {
            method: 'PUT',
            headers: { 'x-ms-blob-type': 'BlockBlob', 'Content-Type': file.type },
            body: chunk,
          }
        );

        if (!res.ok) throw new Error(`Block ${i} failed: ${res.status}`);

        this.uploadProgress.set(Math.round(((i + 1) / totalChunks) * 95));
      }

      // Commit all blocks in order
      const blockListXml = `<?xml version="1.0" encoding="utf-8"?><BlockList>${blockIds.map(id => `<Latest>${id}</Latest>`).join('')}</BlockList>`;

      const commitRes = await fetch(
        `${baseUrl}?${sasParams}&comp=blocklist`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/xml' },
          body: blockListXml,
        }
      );

      if (!commitRes.ok) throw new Error(`Commit failed: ${commitRes.status}`);

      this.uploadProgress.set(100);
      this.uploadedFile.set({ name: file.name, blobUrl });
      this.analyzeVideo(blobUrl);

    } catch (err: any) {
      this.error.set('Upload failed. Please try again.');
      this.uploadProgress.set(null);
    }
  }

  analyzeVideo(blobUrl: string) {
    this.loading.set(true);
    this.error.set(null);
    this.dna.set(null);

    this.http
      .post<{ transcript: string; dna: CreatorDNA }>('http://localhost:3000/api/analyze/video', { blobUrl })
      .subscribe({
        next: result => {
          this.transcript.set(result.transcript);
          this.dna.set(result.dna);
          this.loading.set(false);
        },
        error: () => {
          this.error.set('Analysis failed. Please try again.');
          this.loading.set(false);
        },
      });
  }

  analyze() {
    if (!this.transcript().trim()) return;

    this.loading.set(true);
    this.error.set(null);
    this.dna.set(null);

    this.http
      .post<CreatorDNA>('http://localhost:3000/api/personality/analyze', {
        transcript: this.transcript(),
      })
      .subscribe({
        next: result => {
          this.dna.set(result);
          this.loading.set(false);
        },
        error: () => {
          this.error.set('Analysis failed. Make sure you are signed in and try again.');
          this.loading.set(false);
        },
      });
  }

  reset() {
    this.dna.set(null);
    this.transcript.set('');
    this.error.set(null);
    this.uploadProgress.set(null);
    this.uploadedFile.set(null);
  }
}
