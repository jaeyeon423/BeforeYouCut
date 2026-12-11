import { notFound } from "next/navigation";
import { getDesignerById, getWorkById } from "@/data/mokdong-seed";
import { WorkDetailView } from "@/components/work-detail-view";

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const work = getWorkById(id);

  if (!work) {
    notFound();
  }

  const designer = getDesignerById(work.designerId);
  if (!designer) {
    notFound();
  }

  return <WorkDetailView work={work} designer={designer} />;
}
