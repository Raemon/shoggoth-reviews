'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { FocusLineContext, lineFromHash } from './focusLine';
import { RepoFileReader } from './RepoFileReader';
import { PaneStatusLine } from '@/features/surface-ui/PaneStatusLine';

export function BlobView({ owner, repo, segments }: { owner: string; repo: string; segments: string[] }) {
  const [refLength, setRefLength] = useState(1);
  const path = segments.slice(refLength).join('/');
  const line = useHashLine();
  const focus = useMemo(() => (line === null ? null : { path, line }), [path, line]);
  const lastGuess = refLength + 1 >= segments.length;
  const longerRef = useCallback(() => setRefLength((length) => Math.min(length + 1, segments.length - 1)), [segments.length]);
  if (!path) return <PaneStatusLine tone="error" className="flex-1">No file path in this link.</PaneStatusLine>;
  return (
    <div className="flex h-full min-h-0 flex-col">
      <FocusLineContext value={focus}>
        <RepoFileReader
          key={refLength}
          owner={owner}
          repo={repo}
          refName={segments.slice(0, refLength).join('/')}
          path={path}
          onMissing={lastGuess ? undefined : longerRef}
        />
      </FocusLineContext>
    </div>
  );
}

function useHashLine(): number | null {
  const [line, setLine] = useState<number | null>(null);
  useEffect(() => {
    const read = () => setLine(lineFromHash(window.location.hash));
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);
  return line;
}
