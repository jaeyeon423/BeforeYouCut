import { LoungeDetailView } from "@/components/lounge-detail-view";

export default async function LoungeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <LoungeDetailView postId={id} />;
}
