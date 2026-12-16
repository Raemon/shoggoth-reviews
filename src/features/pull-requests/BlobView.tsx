'use client';

import { useEffect, useMemo, useState } from 'react';
import { FocusLineContext, lineFromHash } from './focusLine';
import { githubUrl } from './pullPaths';
import { RepoFileReader } from './RepoFileReader';
import { encodePath } from '@/features/codebases/repoPaths';
import { OpenOnGithubLink } from '@/features/surface-ui/OpenOnGithubLink';
import { PaneStatusLine } from '@/features/surface-ui/PaneStatusLine';

export function BlobView({ owner, repo, segments }: { owner: string; repo: string; segments: string[] }) {
  const [refLength, setRefLength] = useState(1);
  const ref = segments.slice(0, refLength).join('/');
  const path = segments.slice(refLength).join('/');
  const line = useHashLine();
  const focus = useMemo(() => (line === null ? null : { path, line }), [path, line]);
  const longerRef = refLength + 1 < segments.length ? () => setRefLength(refLength + 1) : undefined;
  if (!path) return <PaneStatusLine tone="error" className="flex-1">No file path in this link.</PaneStatusLine>;
  return (
    <div className="flex h-full min-h-0 flex-col">
      <BlobHeader owner={owner} repo={repo} refName={ref} path={path} />
      <FocusLineContext value={focus}>
        <RepoFileReader key={refLength} owner={owner} repo={repo} refName={ref} path={path} onMissing={longerRef} />
      </FocusLineContext>
    </div>
  );
}

function BlobHeader({ owner, repo, refName, path }: { owner: string; repo: string; refName: string; path: string }) {
  return (
    <header className="flex shrink-0 items-center gap-2 border-b border-panel-edge bg-panel px-3 py-1 text-[11px] leading-4">
      <h1 className="min-w-0 flex-1 truncate font-mono text-ink">{path}</h1>
      <span className="shrink-0 text-ink-dim">at {refName}</span>
      <OpenOnGithubLink href={githubUrl(owner, repo, `blob/${encodePath(refName)}/${encodePath(path)}`)} label="this file" className="text-ink-dim hover:text-accent" />
    </header>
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
