import { listVillagesServer } from '../src/app/data/village-server-repository';
import { getSiteContentServer } from '../src/app/data/site-content-repository';
import { HomePage } from '../src/app/pages/HomePage';

// Re-read village data from the database at most every 5 minutes, so edits
// made directly in Supabase appear without a redeploy.
export const revalidate = 300;

export default async function Page() {
  const [villages, siteContent] = await Promise.all([listVillagesServer(), getSiteContentServer()]);

  return <HomePage initialVillages={villages} siteContent={siteContent} />;
}