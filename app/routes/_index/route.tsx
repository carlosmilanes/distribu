import type { Route } from './+types/route';
import { redirect } from 'react-router';
import { createDistribu } from '@/data/database/mutations/distribus';
import { getDistribus } from '@/data/database/queries/distribus';
import { createSlug } from '@/app/utils/slug';
import { getLastOpenedDistribuSlug } from '@/app/utils/last-opened-distribu';
import { EmptyManager } from './empty-manager';

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'Distribu' },
    { name: 'description', content: 'Financial management made simple' },
  ];
}

export async function clientAction({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const name = formData.get('name') as string;

  if (!name || !name.trim()) {
    throw new Error('Distribu name is required');
  }

  await createDistribu(name.trim());
  return redirect(`/${createSlug(name.trim())}`);
}

/**
Redirects to the last-opened distribu, falling back to any existing one.
Renders the creation UI in place instead of redirecting when there are no distribus yet, to avoid a redirect loop back to "/".
*/
export async function clientLoader() {
  const distribus = await getDistribus();
  if (distribus.length === 0) {
    return null;
  }

  const lastOpenedSlug = getLastOpenedDistribuSlug();
  const hasLastOpened = distribus.some(
    (distribu) => createSlug(distribu.name) === lastOpenedSlug
  );
  const targetSlug = hasLastOpened
    ? lastOpenedSlug
    : createSlug(distribus[0].name);

  throw redirect(`/${targetSlug}`);
}

export default function Index() {
  return <EmptyManager />;
}
