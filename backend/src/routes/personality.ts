import { Router, Response } from 'express';
import { buildCreatorDNA } from '../agents/personalityProfiler';
import { requireAuth, AuthRequest } from '../middleware/auth';

const router = Router();

router.post('/analyze', requireAuth, async (req: AuthRequest, res: Response) => {
  const { transcript } = req.body;
  if (!transcript) {
    res.status(400).json({ error: 'transcript is required' });
    return;
  }

  const dna = await buildCreatorDNA(transcript);
  res.json(dna);
});

export default router;
