import { TscError } from './TscError';

/**
 * Parses the raw string output from a `tsc` command.
 *
 * @param tscOutput The raw string output from `tsc`.
 * @returns An array of TscError objects.
 */
export function parseTscOutput(tscOutput: string): TscError[] {
  const errors: TscError[] = [];

  // Regex to capture the main error line.
  // Group 1: File Path (e.g., /Users/narnitz/work/...)
  // Group 2: Line Number
  // Group 3: Column Number
  // Group 4: Error Code (e.g., TS2551)
  // Group 5: Error Message
  const errorLineRegex = /^(.*?):(\d+):(\d+) - error (TS\d+): (.*)/;

  // Split the output into blocks. Each error block is separated by a blank line.
  // We filter out any empty strings resulting from multiple blank lines.
  const errorBlocks = tscOutput
    .split(/^\s*$/m)
    .filter(block => block.trim() !== '');

  for (const block of errorBlocks) {
    const lines = block.trim().split('\n');
    if (lines.length === 0) continue;

    const firstLine = lines[0];
    if (!firstLine) continue;

    const match = firstLine.match(errorLineRegex);

    if (match && match.length >= 6) {
      const [_, filePath, line, column, errorCode, message] = match;

      // Ensure all required parts are present
      if (!filePath || !line || !column || !errorCode || !message) {
        continue;
      }

      // The rest of the block is the details/context.
      const details = lines.slice(1).join('\n').trim();

      errors.push({
        filePath: filePath.trim(),
        line: parseInt(line, 10),
        column: parseInt(column, 10),
        errorCode: errorCode.trim(),
        message: message.trim(),
        details,
      });
    }
  }

  return errors;
}
