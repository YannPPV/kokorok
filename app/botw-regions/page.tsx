import RegionExplorer from '@/components/RegionExplorer';
import { getRegions } from '@/lib/api';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Breath of the Wild Regions and Shrines | kokorok',
  description:
    'Shrines, DLC shrines and settlements of each region of Hyrule in Zelda: Breath of the Wild.',
};

async function Regions() {
  const regions = await getRegions();

  return (
    <main className="appear xl:[zoom:1.1] mx-auto max-w-[1152px] px-[16px] pb-[56px] md:px-[24px] md:pb-[64px] xl:px-[32px] xl:pb-[80px]">
      <div className="my-[24px] md:my-[36px]">
        <p className="label mb-[8px] text-[13px] md:text-[15px] xl:text-[17px]">
          Breath of the Wild · Field guide
        </p>
        <h1 className="page-title">Regions</h1>
      </div>
      <RegionExplorer regions={regions} />
    </main>
  );
}

export default Regions;
