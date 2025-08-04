import { TscError } from '../helpers/TscError';

/**
 * A dictionary of TscError arrays, grouped by their file path.
 * The key is the file path (string), and the value is an array of errors in that file.
 */

export type GroupedTscErrors = Record<string, TscError[]>;
