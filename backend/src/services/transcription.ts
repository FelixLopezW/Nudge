import { AssemblyAI } from 'assemblyai';

const client = new AssemblyAI({ apiKey: process.env.ASSEMBLYAI_API_KEY! });

// Submits a blob URL to AssemblyAI and waits for the transcript.
// AssemblyAI downloads the video directly from Azure, extracts the audio, and returns text.
export async function transcribeVideo(blobUrl: string): Promise<string> {
  const transcript = await client.transcripts.transcribe({
    audio_url: blobUrl,
    speech_model: 'universal' as any,
    language_detection: true,
  });

  if (transcript.status === 'error') {
    throw new Error(`Transcription failed: ${transcript.error}`);
  }

  return transcript.text ?? '';
}
