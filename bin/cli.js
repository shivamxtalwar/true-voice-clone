#!/usr/bin/env node

import { program } from 'commander';
import { generateAdScript } from '../src/index.js';
import chalk from 'chalk';

program
  .name('true-voice-clone')
  .description('Extract vocal cadence from an audio file and generate an ad read script perfectly matched to that tone.')
  .argument('<audioPath>', 'Path to the input audio file')
  .argument('<productName>', 'Name of the product to create an ad for')
  .action(async (audioPath, productName) => {
    try {
      await generateAdScript(audioPath, productName);
    } catch (err) {
      console.error(chalk.red(`Error: ${err.message}`));
      process.exit(1);
    }
  });

program.parse();
