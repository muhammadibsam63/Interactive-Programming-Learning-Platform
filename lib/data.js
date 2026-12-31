import { coursesA } from './courses-a.js';
import { coursesB } from './courses-b.js';
import { worlds, missions, blogPosts, faqs, achievements, paths } from './content.js';

export const courses = [...coursesA, ...coursesB];
export { worlds, missions, blogPosts, faqs, achievements, paths };
export const courseBySlug = (slug) => courses.find((c) => c.slug === slug);
export const lessonsOf = (course) => course.chapters.flatMap((ch) => ch.lessons.map((l) => ({ ...l, chapter: ch.title })));
export const totalLessons = courses.reduce((n, c) => n + lessonsOf(c).length, 0);
export const worldBySlug = (slug) => worlds.find((w) => w.slug === slug);
export const missionBySlug = (slug) => missions.find((m) => m.slug === slug);
export const postBySlug = (slug) => blogPosts.find((p) => p.slug === slug);
export const categories = ['All', ...new Set(courses.map((c) => c.category))];

export const games = [
  { slug: 'bug-hunter', name: 'Bug Hunter', icon: 'BUG', desc: 'Find the line with the bug before the timer runs out.', skill: 'Debugging', color: '#f43f5e' },
  { slug: 'syntax-master', name: 'Syntax Master', icon: 'SY', desc: 'Rapid-fire syntax questions across JavaScript, CSS and HTML.', skill: 'Syntax', color: '#8b5cf6' },
  { slug: 'output-predictor', name: 'Output Predictor', icon: '=>', desc: 'Read the code. Predict exactly what it prints.', skill: 'Code reading', color: '#22d3ee' },
  { slug: 'flexbox-challenge', name: 'Flexbox Challenge', icon: 'FX', desc: 'Pick the flex properties that match the target layout.', skill: 'CSS Layout', color: '#3b82f6' },
  { slug: 'speed-coding', name: 'Speed Coding', icon: 'SC', desc: 'Type real code snippets fast and accurately.', skill: 'Typing', color: '#f59e0b' },
  { slug: 'code-memory', name: 'Code Memory', icon: 'CM', desc: 'Memorise the snippet, then recall what was in it.', skill: 'Memory', color: '#a855f7' },
  { slug: 'react-hooks', name: 'React Hooks Challenge', icon: 'RH', desc: 'Hooks questions that separate juniors from seniors.', skill: 'React', color: '#06b6d4' },
  { slug: 'js-quiz', name: 'JavaScript Quiz', icon: 'JS', desc: 'Closures, coercion, the event loop — the tricky parts.', skill: 'JavaScript', color: '#eab308' },
];
