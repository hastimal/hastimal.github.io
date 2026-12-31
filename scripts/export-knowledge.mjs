import { execSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { profile } from '../src/data/profile.ts';
import {
  thesis,
  patents,
  ieeePapers,
  journalArticles,
  bookChapters,
  acceptedPublications,
} from '../src/data/publications.ts';
import { upstreamContributions, openSourceRepos } from '../src/data/projects.ts';
import { upcomingTalks, completedTalks2026, mediaAppearances } from '../src/data/talks.ts';
import {
  forthcomingBooks,
  verifiedEbooks,
  corporateEbooks,
  externalArticles,
} from '../src/data/writing.ts';
import { editorialPress, expertPanels, executiveProfiles } from '../src/data/press.ts';
import {
  communityLeadership,
  peerReviewSummary,
  judgingEvents,
  upcomingJudging2027,
  mentoringPrograms,
} from '../src/data/community.ts';
import {
  featuredCredentials,
  earnedCertificationGroups,
  certificationRoadmap,
  memberships,
} from '../src/data/credentials.ts';
import { expertiseAreas } from '../src/data/expertise.ts';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const outFile = resolve(rootDir, 'public/data/knowledge.json');

const BANNED_PATTERNS = [
  /mail\.google\.com/i,
  /drive\.google\.com/i,
  /utm_source=/i,
  /pending payment/i,
  /Paid 10k/i,
  /Paid 35K/i,
  /Usha Mam/i,
  /DIB-D-/i,
  /MEX-D-/i,
  /EAAI-25/i,
  /CAIS-D-/i,
];

function getCommitSha() {
  try {
    return execSync('git rev-parse --short HEAD', { cwd: rootDir }).toString().trim();
  } catch {
    return 'unknown';
  }
}

function slug(prefix, value, idx) {
  const clean = String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 48);
  return `${prefix}-${idx + 1}-${clean}`;
}

function pickUrl(url) {
  if (!url) return null;
  if (!/^https:\/\//.test(url)) {
    throw new Error(`Non-HTTPS URL rejected: ${url}`);
  }
  return url;
}

const exported = {
  schemaVersion: '1.0.0',
  sourceCommit: getCommitSha(),
  generatedAt: new Date().toISOString(),
  site: 'https://hastimal.com',
  profile: {
    id: 'profile-hastimal-jangid',
    name: profile.name,
    tagline: profile.tagline,
    headline: profile.headline,
    shortBio: profile.shortBio,
    longBio: profile.longBio,
    location: profile.location,
    roles: [...profile.roles],
    featuredExpertise: [...profile.featuredExpertise],
    ventures: profile.ventures.map((v, i) => ({
      id: slug('venture', v.name, i),
      name: v.name,
      role: v.role,
      summary: v.summary,
      tags: [...v.tags],
      url: pickUrl(v.url),
    })),
    socials: profile.socials.map((s) => ({
      label: s.label,
      url: pickUrl(s.href),
    })),
  },
  expertise: expertiseAreas.map((a, i) => ({
    id: slug('expertise', a.title, i),
    title: a.title,
    description: a.description,
    competencies: [...a.competencies],
    technologies: [...a.technologies],
    sourceUrl: 'https://hastimal.com/expertise/',
  })),
  publications: {
    thesis: {
      id: 'thesis-umkc-2016',
      title: thesis.title,
      venue: thesis.venue,
      date: thesis.date,
      authors: thesis.authors,
      status: 'published',
      category: 'thesis',
      url: pickUrl(thesis.url),
    },
    ieee: ieeePapers.map((p, i) => ({
      id: slug('ieee', p.title, i),
      title: p.title,
      venue: p.venue,
      location: p.location || null,
      date: p.date,
      authors: p.authors,
      status: 'published',
      category: 'ieee',
      url: pickUrl(p.url),
    })),
    journals: journalArticles.map((p, i) => ({
      id: slug('journal', p.title, i),
      title: p.title,
      venue: p.venue,
      doi: p.doi || null,
      date: p.date,
      authors: p.authors,
      status: 'published',
      category: 'journal',
      url: pickUrl(p.url),
    })),
    bookChapters: bookChapters.map((p, i) => ({
      id: slug('chapter', p.title, i),
      title: p.title,
      venue: p.venue,
      doi: p.doi || null,
      date: p.date,
      authors: p.authors,
      status: 'published',
      category: 'chapter',
      url: pickUrl(p.url),
    })),
    acceptedForthcoming: acceptedPublications.map((p, i) => ({
      id: slug('accepted', p.title, i),
      type: p.type,
      title: p.title,
      venue: p.venue,
      publisher: p.publisher,
      location: p.location,
      date: p.date,
      status: 'accepted_forthcoming',
      url: pickUrl(p.url),
    })),
  },
  patents: patents.map((p, i) => ({
    id: slug('patent', p.number, i),
    jurisdiction: p.jurisdiction,
    number: p.number,
    application: p.application,
    title: p.title,
    company: p.company,
    filingDate: p.filingDate,
    status: p.status,
    isGranted: false,
    inventors: p.inventors,
    url: pickUrl(p.url),
    sourceUrl: 'https://hastimal.com/research/patents/',
  })),
  books: {
    forthcoming: forthcomingBooks.map((b, i) => ({
      id: slug('book-forthcoming', b.title, i),
      title: b.title,
      publisher: b.publisher,
      role: b.role,
      status: 'forthcoming',
      details: b.details,
      url: pickUrl(b.url),
    })),
    verifiedEbooks: verifiedEbooks.map((b, i) => ({
      id: slug('ebook-verified', b.title, i),
      title: b.title,
      publisher: b.publisher,
      role: b.role,
      status: 'published',
      details: b.details,
      url: pickUrl(b.url),
    })),
    corporatePublications: corporateEbooks.map((b, i) => ({
      id: slug('ebook-corporate', b.title, i),
      title: b.title,
      publisher: b.publisher,
      role: b.role,
      status: 'published_corporate',
      details: b.details,
      url: pickUrl(b.url),
    })),
  },
  articles: externalArticles.map((a, i) => ({
    id: slug('article', a.title, i),
    date: a.date,
    platform: a.platform,
    topic: a.topic,
    title: a.title,
    featured: Boolean(a.featured),
    url: pickUrl(a.url),
  })),
  talks: {
    upcoming: upcomingTalks.map((t, i) => ({
      id: slug('talk-upcoming', t.title, i),
      date: t.date,
      title: t.title,
      organizer: t.organizer,
      role: t.role,
      location: t.location,
      status: t.status || 'upcoming',
      url: pickUrl(t.url),
    })),
    completed2026: completedTalks2026.map((t, i) => ({
      id: slug('talk-2026', t.title, i),
      date: t.date,
      title: t.title,
      organizer: t.organizer,
      role: t.role,
      location: t.location,
      category: t.category,
      status: 'completed',
      url: pickUrl(t.url),
      videoUrl: pickUrl(t.videoUrl),
    })),
  },
  media: {
    appearances: mediaAppearances.map((m, i) => ({
      id: slug('media', m.title, i),
      date: m.date,
      outlet: m.outlet,
      type: m.type,
      title: m.title,
      url: pickUrl(m.url),
    })),
    editorialPress: editorialPress.map((p, i) => ({
      id: slug('press', p.title, i),
      date: p.date,
      outlet: p.outlet,
      type: p.type,
      title: p.title,
      url: pickUrl(p.url),
    })),
    expertPanels: expertPanels.map((p, i) => ({
      id: slug('panel', p.title, i),
      date: p.date,
      outlet: p.outlet,
      type: p.type,
      title: p.title,
      url: pickUrl(p.url),
    })),
    profiles: executiveProfiles.map((p, i) => ({
      id: slug('profile', p.title, i),
      date: p.date,
      outlet: p.outlet,
      type: p.type,
      title: p.title,
      url: pickUrl(p.url),
    })),
  },
  projects: {
    upstreamContributions: upstreamContributions.map((c, i) => ({
      id: slug('upstream', c.title, i),
      org: c.org,
      title: c.title,
      type: c.type,
      status: c.status,
      isMerged: /merged/i.test(c.status),
      date: c.date,
      summary: c.summary,
      url: pickUrl(c.url),
      evidenceUrl: pickUrl(c.evidenceUrl),
    })),
    repositories: openSourceRepos.map((r, i) => ({
      id: slug('repo', r.name, i),
      name: r.name,
      theme: r.theme,
      summary: r.summary,
      url: pickUrl(r.url),
      licenseUrl: pickUrl(r.licenseUrl),
    })),
  },
  credentials: {
    credlyProfileUrl: 'https://www.credly.com/users/hastimal-jangid/badges/credly',
    highlights: featuredCredentials.map((fc, i) => ({
      id: slug('highlight', fc.title, i),
      title: fc.title,
      subtitle: fc.subtitle,
      provider: fc.provider,
      url: pickUrl(fc.url),
    })),
    earnedByProvider: earnedCertificationGroups.map((g) => ({
      provider: g.provider,
      status: 'earned',
      count: g.items.length,
      certifications: g.items.map((c, i) => ({
        id: slug('cert', `${g.provider}-${c.name}`, i),
        name: c.name,
        status: 'earned',
      })),
    })),
    roadmap: certificationRoadmap.map((r, i) => ({
      id: slug('roadmap', r.name, i),
      name: r.name,
      status: 'in_progress',
      target: r.target,
    })),
    memberships: memberships.map((m, i) => ({
      id: slug('membership', m.org, i),
      org: m.org,
      grade: m.grade,
      date: m.date,
      url: pickUrl(m.url),
    })),
  },
  community: {
    leadership: communityLeadership.map((c, i) => ({
      id: slug('leadership', c.name, i),
      name: c.name,
      role: c.role,
      summary: c.summary,
    })),
    peerReview: peerReviewSummary.map((r, i) => ({
      id: slug('review', r.category, i),
      category: r.category,
      countLabel: r.count,
      venues: [...r.venues],
      confidentialDetailsOmitted: true,
    })),
    judgingCompleted2026: judgingEvents.map((e, i) => ({
      id: slug('judging-2026', e.name, i),
      name: e.name,
      org: e.org,
      role: e.role,
      date: e.date,
      status: 'completed',
      url: pickUrl(e.url),
    })),
    judgingUpcoming2027: upcomingJudging2027.map((e, i) => ({
      id: slug('judging-2027', e.name, i),
      name: e.name,
      org: e.org,
      date: e.date,
      status: 'upcoming',
    })),
    mentoring: mentoringPrograms.map((m, i) => ({
      id: slug('mentoring', m.program, i),
      program: m.program,
      org: m.org,
      role: m.role,
      period: m.period,
    })),
  },
};

exported.stats = {
  publishedIeeePapers: exported.publications.ieee.length,
  publishedJournals: exported.publications.journals.length,
  publishedBookChapters: exported.publications.bookChapters.length,
  thesisCount: 1,
  acceptedForthcoming: exported.publications.acceptedForthcoming.length,
  patentsFiled: exported.patents.length,
  forthcomingBooks: exported.books.forthcoming.length,
  verifiedEbooks: exported.books.verifiedEbooks.length,
  corporatePublications: exported.books.corporatePublications.length,
  externalArticles: exported.articles.length,
  talksCompleted2026: exported.talks.completed2026.length,
  talksUpcoming2027: exported.talks.upcoming.length,
  mediaAppearances: exported.media.appearances.length,
  editorialPress: exported.media.editorialPress.length,
  expertPanels: exported.media.expertPanels.length,
  upstreamContributions: exported.projects.upstreamContributions.length,
  publicRepositories: exported.projects.repositories.length,
  earnedCertifications: exported.credentials.earnedByProvider.reduce((s, g) => s + g.count, 0),
  roadmapCertifications: exported.credentials.roadmap.length,
  memberships: exported.credentials.memberships.length,
  communityLeadershipRoles: exported.community.leadership.length,
  judgingCompleted2026: exported.community.judgingCompleted2026.length,
  judgingUpcoming2027: exported.community.judgingUpcoming2027.length,
  mentoringPrograms: exported.community.mentoring.length,
  expertiseAreas: exported.expertise.length,
};

const json = JSON.stringify(exported, null, 2);

for (const pattern of BANNED_PATTERNS) {
  if (pattern.test(json)) {
    throw new Error(`Privacy validation failed: banned pattern ${pattern} matched in export!`);
  }
}

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, `${json}\n`, 'utf8');
console.log(`Exported sanitized knowledge base to ${outFile}`);
console.log(JSON.stringify(exported.stats, null, 2));
