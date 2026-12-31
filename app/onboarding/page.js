'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useStore, update, toast, awardXP, notify } from '@/lib/store';
import { Logo } from '@/components/Chrome';

const STEPS = [
  { key: 'experience', title: 'How much programming have you done?', sub: 'We will tune your starting world and difficulty.',
    options: [['Complete Beginner', 'I have never written code'], ['Some Basics', 'I know HTML/CSS or a little JavaScript'], ['Intermediate', 'I build small projects'], ['Advanced', 'I ship real applications']] },
  { key: 'interests', title: 'What excites you most?', sub: 'Pick up to three — your dashboard will recommend these worlds first.', multi: 3,
    options: [['Frontend', 'Websites & interfaces'], ['JavaScript', 'The language of the web'], ['React', 'Modern app UIs'], ['Python', 'Scripts, data & AI'], ['Backend', 'Servers & APIs'], ['Databases', 'Storing real data'], ['AI', 'Intelligent apps'], ['Games & Challenges', 'Compete and climb']] },
  { key: 'goal', title: 'What is your mission?', sub: 'Your goal shapes your learning path.',
    options: [['Get a Job', 'Become job-ready'], ['Freelancing', 'Earn with client work'], ['Build My Product', 'Launch my own idea'], ['University / School', 'Ace my studies'], ['Just for Fun', 'Explore and create']] },
  { key: 'lang', title: 'Preferred learning language?', sub: 'Lessons include both — this sets your default.',
    options: [['en', 'English'], ['ur', 'Roman Urdu summaries']] },
];

export default function Onboarding() {
  const router = useRouter();
  const state = useStore();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({ experience: '', interests: [], goal: '', lang: 'en' });
  const cur = STEPS[step];
  const name = state.user?.name?.split(' ')[0] || 'Explorer';

  const pick = (value) => {
    if (cur.multi) {
      const has = answers.interests.includes(value);
      const next = has ? answers.interests.filter((i) => i !== value)
        : answers.interests.length < cur.multi ? [...answers.interests, value] : answers.interests;
      setAnswers({ ...answers, interests: next });
    } else {
      setAnswers({ ...answers, [cur.key]: value });
    }
  };
  const canNext = cur.multi ? answers.interests.length > 0 : !!answers[cur.key];

  const finish = () => {
    update((s) => {
      s.prefs = { ...s.prefs, ...answers };
      s.onboarded = true;
      awardXP(s, 50, 'Completed onboarding', 'onboarding');
      notify(s, 'Universe personalized', 'Your dashboard is tuned to your goals. First lesson awaits.');
    });
    toast('Welcome to CODEVERSE X! +50 XP');
    router.push('/dashboard');
  };

  return (
    <div style={{ minHeight: '100svh', display: 'flex', flexDirection: 'column', padding: '34px 22px 50px',
      background: 'radial-gradient(700px 440px at 50% -5%,rgba(139,92,246,.3),transparent 65%)' }}>
      <div className="wrap" style={{ maxWidth: 860, flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Logo />
        <div style={{ margin: 'auto 0', paddingTop: 40 }}>
          <p className="eyebrow">Step {step + 1} of {STEPS.length}{step === 0 ? ` · Welcome, ${name}` : ''}</p>
          <div className="progress mt-m" style={{ maxWidth: 420 }}><i style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} /></div>
          <h1 className="h-lg mt-m" style={{ maxWidth: 680 }}>{cur.title}</h1>
          <p className="lead mt-s">{cur.sub}</p>
          <div className="grid g2 mt-l" style={{ gap: 16 }}>
            {cur.options.map(([value, desc]) => {
              const selected = cur.multi ? answers.interests.includes(value) : answers[cur.key] === value;
              return (
                <button key={value} onClick={() => pick(value)} className="glass card"
                  style={{ textAlign: 'left', padding: 24, borderColor: selected ? 'rgba(168,85,247,.7)' : undefined,
                    background: selected ? 'rgba(139,92,246,.16)' : undefined }} aria-pressed={selected}>
                  <b style={{ fontSize: 18 }}>{selected ? '◆ ' : ''}{cur.key === 'lang' ? desc : value}</b>
                  {cur.key !== 'lang' && <p className="muted small mt-s">{desc}</p>}
                </button>
              );
            })}
          </div>
          <div style={{ display: 'flex', gap: 12, marginTop: 40, flexWrap: 'wrap' }}>
            {step > 0 && <button className="btn btn-ghost" onClick={() => setStep(step - 1)}>← Back</button>}
            {step < STEPS.length - 1
              ? <button className="btn btn-primary" disabled={!canNext} onClick={() => setStep(step + 1)}>Continue →</button>
              : <button className="btn btn-primary" disabled={!canNext} onClick={finish}>Enter the Universe ✦</button>}
            <button className="btn btn-ghost" style={{ marginLeft: 'auto' }} onClick={finish}>Skip</button>
          </div>
        </div>
      </div>
    </div>
  );
}
