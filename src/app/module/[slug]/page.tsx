import { notFound } from 'next/navigation';
import { MODULES, MODULE_BY_SLUG } from '@/data/modules';
import { ModuleStudio } from '@/components/ModuleStudio';

export function generateStaticParams() {
  return MODULES.map((m) => ({ slug: m.slug }));
}

export default async function ModulePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const moduleData = MODULE_BY_SLUG[slug];
  if (!moduleData) {
    notFound();
  }
  return <ModuleStudio moduleData={moduleData} />;
}
