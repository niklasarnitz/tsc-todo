/**
 * Represents a single TypeScript error parsed from the tsc output.
 */

export interface TscError {
  filePath: string;
  line: number;
  column: number;
  errorCode: string;
  message: string;
  /** The raw context block (code snippets and hints) for the error. */
  details: string;
}
