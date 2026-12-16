import { BlobView } from '@/features/pull-requests/BlobView';
import { ColumnNavProvider } from '@/features/pull-requests/columnNav';

export default async function BlobPage({ params }: { params: Promise<{ owner: string; repo: string; path: string[] }> }) {
  const { owner, repo, path } = await params;
  return (
    <ColumnNavProvider>
      <BlobView owner={owner} repo={repo} segments={path} />
    </ColumnNavProvider>
  );
}
