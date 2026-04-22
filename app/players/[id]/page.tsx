import PlayerDetailModule from "@/modules/players/detail";

interface PageProps {
  params: Promise<{ id: string }>;
}

const PlayerDetailPage = async ({ params }: PageProps) => {
  const { id } = await params;
  return <PlayerDetailModule playerId={id} />;
};

export default PlayerDetailPage;
