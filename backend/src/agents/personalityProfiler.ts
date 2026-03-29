import Anthropic from '@anthropic-ai/sdk';

export interface CreatorDNA {
  creatorType: string;      // e.g. 'reactor', 'strategist', 'chaotic player'
  humorStyle: string;
  pacePreference: string;   // e.g. 'calm/cinematic', 'chaotic/meme-heavy'
  voicePatterns: string[];
  raw: string;
}

export async function buildCreatorDNA(transcriptOrDescription: string): Promise<CreatorDNA> {
  const client = new Anthropic();
  const message = await client.messages.create({
    model: 'claude-opus-4-6',
    max_tokens: 1024,
    messages: [
      {
        role: 'user',
        content: `You are a Personality Profiler Agent for content creators.
Analyze the following footage description or transcript and build a creator DNA profile.

Return a JSON object with these fields:
- creatorType: one of 'reactor', 'strategist', 'chaotic player', 'educator', 'entertainer', 'storyteller'
- humorStyle: brief description of humor approach
- pacePreference: 'calm/cinematic' | 'chaotic/meme-heavy' | 'balanced'
- voicePatterns: array of 3-5 phrases or patterns that characterize this creator

Footage/transcript:
${transcriptOrDescription}

Respond with only valid JSON.`,
      },
    ],
  });

  const raw = message.content[0].type === 'text' ? message.content[0].text : '';
  const text = raw.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/i, '').trim();
  const parsed = JSON.parse(text);

  return { ...parsed, raw };
}
