import { formatAsMarkdownTaskList } from './formatAsMarkdownTaskList';
import { groupErrorsByFile } from './groupErrorsByFile';
import { parseTscOutput } from './parseTscOutput';

/**
 * The main function to convert raw `tsc` output into a Markdown task list.
 * This orchestrates the parsing, grouping, and formatting steps.
 *
 * @param tscOutput The raw string output from a `tsc` command.
 * @returns A formatted Markdown string.
 */

export function tscOutputToMarkdown(tscOutput: string): string {
  // First, remove the summary table at the end, as it's not a parsable error.
  const summaryRegex = /^Found \d+ error(s)? in \d+ file(s)?\.(.|\n)*/m;
  const cleanOutput = tscOutput.replace(summaryRegex, '').trim();

  const parsedErrors = parseTscOutput(cleanOutput);
  const groupedErrors = groupErrorsByFile(parsedErrors);
  const markdown = formatAsMarkdownTaskList(groupedErrors);

  return markdown;
}
