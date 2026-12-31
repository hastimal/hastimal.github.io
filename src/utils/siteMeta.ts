import { execSync } from 'node:child_process';

function readGit(cmd: string, fallback: string): string {
  try {
    const out = execSync(cmd, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    return out || fallback;
  } catch {
    return fallback;
  }
}

const rawIso = readGit(
  'git log -1 --format=%cI -- src/data src/pages src/components src/layouts',
  '2026-12-31T00:00:00Z'
);
const shortCommit = readGit(
  'git log -1 --format=%h -- src/data src/pages src/components src/layouts',
  'unknown'
);

const parsed = new Date(rawIso);
const formattedDate = Number.isNaN(parsed.getTime())
  ? 'Dec 31, 2026'
  : parsed.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC',
    });

export const siteMeta = {
  lastUpdatedIso: rawIso,
  lastUpdatedDate: Number.isNaN(parsed.getTime()) ? '2026-12-31' : parsed.toISOString().slice(0, 10),
  lastUpdatedLabel: formattedDate,
  lastUpdatedCommit: shortCommit,
};
