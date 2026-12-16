import type { Metadata } from 'next';
import Workspace from '@/components/Workspace';
import './workspace.css';
export const metadata: Metadata = {
  title: 'Live demo workspace',
  description:
    'Try FactoryMitra with three simulated MIDC Pune machine shops: assets, work orders, preventive plans, spare parts, vendors and MTBF/MTTR analytics.',
  robots: { index: false },
};
export default function AppPage() {
  return <Workspace />;
}
