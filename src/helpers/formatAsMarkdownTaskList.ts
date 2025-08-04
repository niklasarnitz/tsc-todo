import { GroupedTscErrors } from '../types/GroupedTscErrors';

/**
 * Formats grouped TypeScript errors into a Markdown task list.
 *
 * @param groupedErrors A GroupedTscErrors object.
 * @returns A string containing the formatted Markdown.
 */
export function formatAsMarkdownTaskList(
  groupedErrors: GroupedTscErrors
): string {
  const markdownLines: string[] = [];

  for (const filePath in groupedErrors) {
    // Add the file path as a main task item
    markdownLines.push(`- [ ] ${filePath}`);

    const errors = groupedErrors[filePath];
    if (!errors) continue;

    for (const error of errors) {
      // Add each error as a sub-task item
      markdownLines.push(`    - [ ] ${error.message}`);

      // Add the details in a code block if they exist
      if (error.details) {
        markdownLines.push('```');
        markdownLines.push(error.details);
        markdownLines.push('```');
      }
    }
    // Add a blank line for better separation between files
    markdownLines.push('');
  }

  return markdownLines.join('\n').trim();
}
