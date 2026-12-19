import type { Route } from './+types/route';
import { redirect } from 'react-router';
import { FundsManager } from './funds-manager';
import { slugToDisplayName, createSlug } from '@/app/utils/slug';
import { mockFundsData, mockReserves } from '@/data/mockData';
import { ReservesList } from './reserves-list';
import { FundsContextProvider } from '@/app/contexts/funds-context';
import { DistribuSwitcher } from './distribu-switcher';
import { createDistribu } from '@/data/database/mutations/distribus';
import { getDistribus } from '@/data/database/queries/distribus';
import { setLastOpenedDistribuSlug } from '@/app/utils/last-opened-distribu';

export function meta({ params }: Route.MetaArgs) {
  const displayName = slugToDisplayName(params.distribuName);
  return [
    { title: `${displayName} - Distribu` },
    {
      name: 'description',
      content: `Managing ${displayName} distribu workspace`,
    },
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

export async function clientLoader({ params }: Route.LoaderArgs) {
  setLastOpenedDistribuSlug(params.distribuName);

  const distribus = await getDistribus();
  const otherDistribus = distribus
    .filter((distribu) => createSlug(distribu.name) !== params.distribuName)
    .map((distribu) => ({
      name: distribu.name,
      slug: createSlug(distribu.name),
    }));

  return {
    displayName: slugToDisplayName(params.distribuName),
    fundsData: mockFundsData,
    reserves: mockReserves,
    otherDistribus,
  };
}

export default function Distribu({ loaderData }: Route.ComponentProps) {
  return (
    <FundsContextProvider fundsStatus={loaderData.fundsData.status}>
      <DistribuSwitcher
        distribuName={loaderData.displayName}
        otherDistribus={loaderData.otherDistribus}
      />
      <ReservesList reserves={loaderData.reserves} />
      <FundsManager fundsData={loaderData.fundsData} />
    </FundsContextProvider>
  );
}