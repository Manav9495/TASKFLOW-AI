/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/** Page registry: PageId -> factory({ rerender }). */
import { createDashboardPage } from './dashboard.js';
import { createProjectsPage } from './projects.js';
import { createTasksPage } from './tasks.js';
import { createInboxPage } from './inbox.js';
import { createMeetingsPage } from './meetings.js';
import { createCalendarPage } from './calendar.js';
import { createDocumentsPage } from './documents.js';
import { createAssistantPage } from './assistant.js';
import { createSettingsPage } from './settings.js';
import { createProfilePage } from './profile.js';
import { createAuthPage } from './auth.js';

export const pageFactories = {
  dashboard: createDashboardPage,
  projects: createProjectsPage,
  'my-tasks': createTasksPage,
  inbox: createInboxPage,
  meetings: createMeetingsPage,
  calendar: createCalendarPage,
  documents: createDocumentsPage,
  'ai-assistant': createAssistantPage,
  settings: createSettingsPage,
  profile: createProfilePage,
  login: (context) => createAuthPage('login', context),
  signup: (context) => createAuthPage('signup', context),
};
