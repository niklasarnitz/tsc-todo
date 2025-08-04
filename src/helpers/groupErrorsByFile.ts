import { GroupedTscErrors } from '../types/GroupedTscErrors';
import { TscError } from './TscError';

/**
 * Groups an array of TscError objects by their file path.
 *
 * @param errors An array of TscError objects.
 * @returns A GroupedTscErrors object.
 */
export function groupErrorsByFile(errors: TscError[]): GroupedTscErrors {
  return errors.reduce((acc, error) => {
    if (!acc[error.filePath]) {
      acc[error.filePath] = [];
    }
    acc[error.filePath]!.push(error);
    return acc;
  }, {} as GroupedTscErrors);
}
