import type { Metadata } from 'next';
import Workspace from '@/components/Workspace';
import './workspace.css';
export const metadata: Metadata = {
  title: 'Demo workspace',
  description:
    'Explore simulated assets, work orders, PM, spare parts, vendors, reliability and machine shop history in FactoryMitra.',
};
export default function AppPage() {
  return <Workspace />;
}
