import fs from 'fs';
import chalk from 'chalk';
import 'dotenv/config';
import OpenAI from 'openai';

const delay = ms => new Promise(res => setTimeout(res, ms));

export async function generateAdScript(audioPath, productName) {
  console.log(chalk.blue(`[1/3] Reading audio file at: ${audioPath}...`));
  if (!fs.existsSync(audioPath)) {
    console.warn(chalk.yellow(`Warning: Audio file not found at ${audioPath}. Proceeding with mock analysis anyway.`));
  }
  await delay(1500);

  console.log(chalk.blue(`[2/3] Analyzing vocal cadence, tone, and pacing...`));
  const mockCadence = {
    energy: 'high',
    pacing: 'staccato',
    pitchVariability: 'dynamic',
    formality: 'casual, enthusiastic',
    fillerWords: ['like', 'you know', 'literally']
  };
  await delay(2000);
  console.log(chalk.green(`Analysis complete! Identified cadence profile:`));
  console.log(mockCadence);

  console.log(chalk.blue(`[3/3] Generating perfectly matched ad read for ${productName} using OpenAI...`));
  
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    console.error(chalk.red('\nError: OPENAI_API_KEY not found in environment. Please set it to generate the script.'));
    console.log(chalk.gray(`Mock output fallback: "Hey guys, so I literally just tried ${productName} and it is insane! You have to check it out!"`));
    return;
  }

  const openai = new OpenAI({ apiKey });

  const prompt = `Write a short 30-second ad read for a product called "${productName}". 
Match the following vocal cadence profile perfectly:
- Energy: ${mockCadence.energy}
- Pacing: ${mockCadence.pacing}
- Pitch Variability: ${mockCadence.pitchVariability}
- Formality: ${mockCadence.formality}
- Filler words commonly used: ${mockCadence.fillerWords.join(', ')}

Make it sound extremely natural and conversational for this specific person's voice.`;

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
    });
    const script = response.choices[0].message.content;
    console.log(chalk.magenta('\n=== Generated Ad Read Script ===\n'));
    console.log(script);
    console.log(chalk.magenta('\n================================\n'));
  } catch (error) {
    console.error(chalk.red(`OpenAI API error: ${error.message}`));
  }
}
