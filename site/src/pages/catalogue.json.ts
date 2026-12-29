import { catalogue } from '../lib/catalogue.ts';

/** Read by the builds service to check what it stores. */
export const GET = () => Response.json(catalogue);
