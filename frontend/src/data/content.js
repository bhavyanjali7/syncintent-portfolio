export const TAGLINE = 'Good skills need good company.';
export const VISION = 'A world where every skilled person has the right people and the right tools around them to do their best work.';
export const MISSION = 'We build simple, connected platforms that bring people, data and work into one place, so institutions and teams spend less time managing and more time growing.';
export const MANIFESTO = 'We turn *spreadsheets,* *forms* and *chat* *threads* into platforms people actually use. One place. Every role. Reports in a click.';
export const EMAIL = 'syncintent@gmail.com';

export const PROJECTS = [
  { id: 'cdc-explorer', name: 'CDC Explorer', glyph: 'compass', status: 'Live',
    line: 'A whole campus’s career readiness, in one portal.', headline: ['2,208', 'verified users'],
    stats: [['2,208', 'verified accounts'], ['2,186', 'students'], ['22', 'staff and admins']],
    before: ['Spreadsheets', 'Manual forms', 'ERP portal', 'Score sheets', 'Internship lists'],
    feats: [['compass', 'Track enrolment'], ['chart', 'Readiness scores'], ['folder', 'Projects and internships'], ['link', 'Live ERP records']],
    flow: ['Sign in', 'Pick a track', 'Check readiness', 'Apply to drives'],
    stack: ['React', 'FastAPI', 'PostgreSQL', 'Google OAuth', 'Google Sheets sync'] },
  { id: 'project-tracker', name: 'HITAM Project Tracker', glyph: 'grid', status: 'Live',
    line: 'Live industry projects, tracked hour by hour.', headline: ['2', 'industry partners'],
    stats: [['2', 'partner workspaces'], ['3', 'user roles'], ['4', 'one-click reports']],
    before: ['Spreadsheets', 'Chat updates', 'Meeting notes', 'Attendance sheets', 'Blocker emails'],
    feats: [['clock', 'Hourly work logs'], ['doc', 'Meeting minutes'], ['flag', 'Blocker tracking'], ['down', 'PDF and CSV exports']],
    flow: ['Log hours', 'Post standup', 'Share minutes', 'Export report'],
    stack: ['Vue 3', 'FastAPI', 'PostgreSQL', 'Supabase', 'Render'] },
  { id: 'fixly-erp', name: 'Fixly Services ERP', glyph: 'kanban', status: 'Built',
    line: 'Sprints, people and reports in one command centre.', headline: ['15+', 'role types'],
    stats: [['14-day', 'sprints'], ['15+', 'role types'], ['5', 'connected hubs']],
    before: ['Sprint board', 'Standup app', 'Attendance sheet', 'Meeting docs', 'Exec summaries'],
    feats: [['bolt', 'Scrum sprints'], ['check', 'QA approvals'], ['cal', 'Attendance'], ['doc', 'Executive PDFs']],
    flow: ['User story', 'In progress', 'QA review', 'Approved'],
    stack: ['Vue 3', 'FastAPI', 'PostgreSQL', 'Supabase', 'Google OAuth'] }
];

export const PROJECT_IDS = PROJECTS.map(p => p.id);

export const PRINCIPLES = [
  ['One place, not five', 'Scattered tools become one source of truth.'],
  ['Built around roles', 'Everyone sees exactly what their job needs.'],
  ['Reports in a click', 'Live data, ready for leadership.'],
  ['Shipped and used', 'Real platforms with real users.']
];

export const STATS = [
  ['2,208', 'verified users on our platforms'],
  ['3', 'platforms built'],
  ['2', 'industry partners'],
  ['15+', 'roles in one ERP']
];

export const NAV_LINKS = [['Services', '#services'], ['Work', '#work'], ['Process', '#process'], ['FAQ', '#faq']];

export const HERO_SUB = 'We design and build connected platforms for institutions, startups and growing teams: portals, ERPs, trackers and whatever your work needs next.';

export const OPENING_BLURB = 'A full-stack product studio. Three platforms shipped, and ready to build what comes next.';

/* `tag` is proof where we have it ("Built: …"), and an open door where we don't */
export const SERVICES = [
  { icon: 'compass', title: 'Portals & platforms', text: 'Student, member or customer portals with sign-in, roles and records in one place.', tag: 'Built: CDC Explorer' },
  { icon: 'bolt', title: 'ERPs & internal tools', text: 'Sprints, attendance, approvals, inventory or HR, shaped around the roles in your team.', tag: 'Built: Fixly Services ERP' },
  { icon: 'clock', title: 'Trackers & workflows', text: 'Projects, tasks, logs and sign-offs that replace chat threads and shared sheets.', tag: 'Built: HITAM Project Tracker' },
  { icon: 'chart', title: 'Dashboards & reports', text: 'Live numbers from every corner of your work, exported to PDF or CSV in one click.', tag: 'In every build' },
  { icon: 'link', title: 'Integrations & automation', text: 'Connect sign-in, spreadsheets, existing ERPs and the tools you already pay for, so data moves on its own.', tag: 'Ready to build' },
  { icon: 'folder', title: 'Your idea, built', text: 'Something that doesn’t fit a box? Bring us the problem and we’ll shape the product with you.', tag: 'Ready to build', link: '#contact' }
];

export const STEPS = [
  ['Listen', 'We sit with your team and map how work moves today: every sheet, form and chat thread.'],
  ['Design', 'A clickable prototype built around each role, so you see the product before any code.'],
  ['Build', 'Regular releases you can try as we go, on a modern stack: React or Vue, FastAPI and PostgreSQL.'],
  ['Launch', 'We bring your existing data across, get your people signed in and keep improving from real use.']
];

export const FAQ = [
  ['Who do you build for?', 'Institutions, startups and growing teams whose work is spread across spreadsheets, forms and chat apps. We started with campuses and companies, and we’re ready for whatever you’re building next.'],
  ['Can it work with the tools we already use?', 'Yes. Our platforms connect to Google sign-in, Google Sheets and existing ERP records, so nothing has to be thrown away on day one.'],
  ['How much does a platform cost?', 'It depends on the roles, features and integrations you need. Tell us how your team works today and we’ll come back with a scoped estimate.'],
  ['How long does it take?', 'That depends on scope too. After our first conversation we share a plan with clear milestones, and you can try each release as it lands.'],
  ['What happens after launch?', 'We help your people get started and keep shipping improvements based on how the platform is actually used.']
];

export const PROJECT_TYPES = ['Portal or platform', 'ERP or internal tool', 'Tracker or workflow', 'Dashboards', 'Integrations', 'Something new'];

export const MARQUEE_TOP = [['Good skills', 0], ['good company', 1], ['Keep everyone in sync', 0]];
export const MARQUEE_WORK = [['Selected work', 1], ['Shipped', 0], ['Ready for more', 1]];
