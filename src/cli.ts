#!/usr/bin/env node

import { tscOutputToMarkdown } from './helpers/tscOutputToMarkdown.js';
import * as fs from 'fs';
import * as path from 'path';
import { getIsoDate } from './helpers/getIsoDate.js';
import { readStdin } from './helpers/readStdin.js';

/**
 * Main CLI function
 */
async function main() {
  try {
    const args = process.argv.slice(2);
    const writeToFile = args.includes('--file');

    // Read input from stdin
    const tscOutput = await readStdin();

    if (!tscOutput.trim()) {
      console.error('No input received from stdin');
      process.exit(1);
    }

    // Convert tsc output to markdown
    const markdown = tscOutputToMarkdown(tscOutput);

    if (writeToFile) {
      // Write to file with ISO date
      const filename = `tsc-todo-${getIsoDate()}.md`;
      const filepath = path.resolve(process.cwd(), filename);

      fs.writeFileSync(filepath, markdown, 'utf8');
      console.log(`Markdown todo list written to: ${filepath}`);
    } else {
      // Output to console
      console.log(markdown);
    }
  } catch (error) {
    console.error('Error processing tsc output:', error);
    process.exit(1);
  }
}

// Only run if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}
