import { Router, Response } from 'express';
import { requireAuth, AuthRequest } from '../middleware/auth';
import { transcribeVideo } from '../services/transcription';
import { buildCreatorDNA } from '../agents/personalityProfiler';

const router = Router();

// POST /api/analyze/video
// Full pipeline: Azure blob URL → transcribe → build Creator DNA
router.post('/video', requireAuth, async (req: AuthRequest, res: Response) => {
  const { blobUrl } = req.body;

  if (!blobUrl) {
    res.status(400).json({ error: 'blobUrl is required' });
    return;
  }

  try {
    // Step 1: Transcribe the video (AssemblyAI downloads from Azure, extracts audio)
    const transcript = await transcribeVideo(blobUrl);

    if (!transcript) {
      res.status(422).json({ error: 'Could not extract speech from video.' });
      return;
    }

    // Step 2: Feed transcript into Personality Profiler agent
    const dna = await buildCreatorDNA(transcript);

    res.json({ transcript, dna });
  } catch (err: any) {
    res.status(500).json({ error: err.message ?? 'Analysis failed' });
  }
});

export default router;
