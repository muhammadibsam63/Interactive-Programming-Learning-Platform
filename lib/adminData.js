'use client';
import { courses, worlds, missions, games, blogPosts, achievements, lessonsOf } from './data';

export function seedAdmin() {
  return {
    users: [
      { id: 'u-demo-student', name: 'Demo Student', email: 'student@codeverse.demo', role: 'student', status: 'active', xp: 0 },
      { id: 'u-demo-admin', name: 'Demo Admin', email: 'admin@codeverse.demo', role: 'admin', status: 'active', xp: 0 },
    ],
    courses: courses.map((c) => ({ id: c.slug, title: c.title, world: c.world, category: c.category, level: c.level, lessons: lessonsOf(c).length, status: 'published' })),
    worlds: worlds.map((w) => ({ id: w.slug, name: w.name, tagline: w.tagline, courses: w.courseSlugs.length, status: 'published' })),
    lessons: courses.flatMap((c) => lessonsOf(c).map((l) => ({ id: `${c.slug}/${l.slug}`, title: l.title, course: c.title, minutes: l.minutes, xp: l.xp, status: 'published' }))),
    questions: courses.flatMap((c) => lessonsOf(c).map((l) => ({ id: `q-${c.slug}-${l.slug}`, question: l.quiz.q, course: c.title, options: l.quiz.options.length, status: 'published' }))),
    missions: missions.map((m) => ({ id: m.slug, title: m.title, category: m.category, difficulty: m.difficulty, xp: m.xp, tests: m.tests.length, status: 'published' })),
    games: games.map((g) => ({ id: g.slug, name: g.name, skill: g.skill, status: 'published' })),
    achievements: achievements.map((a) => ({ id: a.id, name: a.name, description: a.desc, status: 'published' })),
    certificates: [],
    blog: blogPosts.map((p) => ({ id: p.slug, title: p.title, category: p.category, minutes: p.minutes, status: 'published' })),
    reports: [],
  };
}

export const ADMIN_SECTIONS = {
  users: { title: 'Users', fields: [['name', 'Name'], ['email', 'Email'], ['role', 'Role'], ['status', 'Status'], ['xp', 'XP']],
    form: [['name', 'Full name'], ['email', 'Email'], ['role', 'Role (student/admin)'], ['status', 'Status (active/suspended)']] },
  courses: { title: 'Courses', fields: [['title', 'Title'], ['world', 'World'], ['category', 'Category'], ['level', 'Level'], ['lessons', 'Lessons'], ['status', 'Status']],
    form: [['title', 'Course title'], ['world', 'World'], ['category', 'Category'], ['level', 'Level'], ['status', 'Status (published/draft)']] },
  worlds: { title: 'Worlds', fields: [['name', 'Name'], ['tagline', 'Tagline'], ['courses', 'Courses'], ['status', 'Status']],
    form: [['name', 'World name'], ['tagline', 'Tagline'], ['status', 'Status (published/draft)']] },
  lessons: { title: 'Lessons', fields: [['title', 'Title'], ['course', 'Course'], ['minutes', 'Minutes'], ['xp', 'XP'], ['status', 'Status']],
    form: [['title', 'Lesson title'], ['course', 'Course'], ['minutes', 'Minutes'], ['xp', 'XP'], ['status', 'Status (published/draft)']] },
  questions: { title: 'Quiz Questions', fields: [['question', 'Question'], ['course', 'Course'], ['options', 'Options'], ['status', 'Status']],
    form: [['question', 'Question'], ['course', 'Course'], ['status', 'Status (published/draft)']] },
  missions: { title: 'Missions', fields: [['title', 'Title'], ['category', 'Category'], ['difficulty', 'Difficulty'], ['xp', 'XP'], ['tests', 'Tests'], ['status', 'Status']],
    form: [['title', 'Mission title'], ['category', 'Category'], ['difficulty', 'Difficulty'], ['xp', 'XP'], ['status', 'Status (published/draft)']] },
  games: { title: 'Games', fields: [['name', 'Name'], ['skill', 'Skill'], ['status', 'Status']],
    form: [['name', 'Game name'], ['skill', 'Skill trained'], ['status', 'Status (published/draft)']] },
  achievements: { title: 'Achievements', fields: [['name', 'Name'], ['description', 'Description'], ['status', 'Status']],
    form: [['name', 'Achievement name'], ['description', 'Description'], ['status', 'Status (published/draft)']] },
  certificates: { title: 'Certificates', fields: [['student', 'Student'], ['course', 'Course'], ['code', 'Code'], ['status', 'Status']],
    form: [['student', 'Student name'], ['course', 'Course'], ['code', 'Verification code'], ['status', 'Status (issued/revoked)']] },
  blog: { title: 'Blog Posts', fields: [['title', 'Title'], ['category', 'Category'], ['minutes', 'Read (min)'], ['status', 'Status']],
    form: [['title', 'Post title'], ['category', 'Category'], ['minutes', 'Read minutes'], ['status', 'Status (published/draft)']] },
  reports: { title: 'Reports & Messages', fields: [['name', 'From'], ['email', 'Email'], ['subject', 'Subject'], ['status', 'Status']],
    form: [['name', 'From'], ['email', 'Email'], ['subject', 'Subject'], ['status', 'Status (open/closed)']] },
};
export function ensureAdmin(s) {
  if (!s.adminData) s.adminData = seedAdmin();
  // Merge real local registrations + contact messages + certificates.
  for (const u of s.users) {
    if (!s.adminData.users.some((x) => x.email === u.email)) {
      s.adminData.users.push({ id: u.id, name: u.name, email: u.email, role: u.role, status: 'active', xp: 0 });
    }
  }
  s.adminData.reports = s.contact.map((c, i) => ({ id: 'r-' + i, name: c.name, email: c.email, subject: c.subject, status: c.status || 'open', message: c.message }));
  s.adminData.certificates = s.certs.map((c) => ({ id: c.code, student: s.user?.name || 'Explorer', course: c.title, code: c.code, status: 'issued' }));
  return s.adminData;
}
