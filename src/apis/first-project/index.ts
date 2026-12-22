import { fetchCollection } from '../_commons/cms';
import {
  FIRST_PROJECT,
  FirstProject,
  FirstProjectRow,
  mergeFirstProject,
} from '../../content/first-project';

const NONE: FirstProjectRow[] = [];

/** The first project as last saved in the admin ("Rayong Project"). */
export const findFirstProject = async (): Promise<FirstProject> => {
  const rows = await fetchCollection<FirstProjectRow>('first_project', NONE);
  return rows.length ? mergeFirstProject(rows[0]) : FIRST_PROJECT;
};
