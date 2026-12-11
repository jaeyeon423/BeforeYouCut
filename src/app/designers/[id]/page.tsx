import { notFound } from "next/navigation";
import { getDesignerById, getWorksByDesignerId } from "@/data/mokdong-seed";
import { DesignerDetailView } from "@/components/designer-detail-view";

export default async function DesignerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const designer = getDesignerById(id);

  if (!designer) {
    notFound();
  }

  const works = getWorksByDesignerId(designer.id);
  return <DesignerDetailView designer={designer} works={works} />;
}
