#!/usr/bin/env node

import { tscOutputToMarkdown } from './helpers/tscOutputToMarkdown.js';
import * as fs from 'fs';
import * as path from 'path';
import { getIsoDate } from './helpers/getIsoDate.js';
import { readStdin } from './helpers/readStdin.js';

/**
 * Display help information
 */
function showHelp() {
  console.log(`
tsc-todo - Convert TypeScript compiler output into Markdown todo list

Usage:
  tsc --noEmit | npx tsc-todo              # Output to console
  tsc --noEmit | npx tsc-todo --file       # Save to file
  bunx tsc-todo --help                     # Show this help

Options:
  --file    Save output to a file named tsc-todo-YYYY-MM-DD.md
  --help    Show this help message

Examples:
  tsc --noEmit | npx tsc-todo
  tsc --noEmit 2>&1 | npx tsc-todo --file
`);
}

/**
 * Main CLI function
 */
async function main() {
  try {
    const args = process.argv.slice(2);
    const writeToFile = args.includes('--file');
    const showHelpFlag = args.includes('--help') || args.includes('-h');

    if (showHelpFlag) {
      showHelp();
      process.exit(0);
    }

    // Read input from stdin
    const tscOutput = await readStdin();

    if (!tscOutput.trim()) {
      console.error('No input received from stdin');
      console.error('Usage: tsc --noEmit | npx tsc-todo');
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

// Run the main function
main();
