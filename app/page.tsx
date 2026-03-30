'use client';

import { useState } from 'react';

export default function TrainingModulePage() {
  const [topic, setTopic] = useState('');
  const [level, setLevel] = useState('All Levels');
  const [duration, setDuration] = useState('60 minutes');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  async function generate(e: React.FormEvent) {
    e.preventDefault();
    if (!topic.trim()) return;
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'deepseek-chat',
          messages: [
            {
              role: 'user',
              content: `You are an expert corporate training designer and L&D professional. Create a complete corporate training module.

**Training Topic:** ${topic}
**Employee Level:** ${level}
**Training Duration:** ${duration}

Generate:

## Corporate Training Module: ${topic}

### Learning Objectives
By the end of this module, employees will be able to:
1. [Objective 1]
2. [Objective 2]
3. [Objective 3]
4. [Objective 4]

### Module Overview
- **Duration:** ${duration}
- **Format:** [In-person / Online / Hybrid]
- **Prerequisites:** [Any required prior knowledge]
- **Target Audience:** ${level}

### Content Outline

**Section 1: Introduction** (10% of time)
[Overview and why this matters to the employee]

**Section 2: Core Content** (60% of time)
[Main training content broken into 3-4 subsections]
[Subsection A:]
[Subsection B:]

**Section 3: Application** (20% of time)
[Practical exercises, case studies, role-playing scenarios]

**Section 4: Summary & Q&A** (10% of time)
[Key takeaways and open questions]

### Activities
- **Icebreaker:** [Quick engagement activity]
- **Main Activity:** [Core learning exercise]
- **Case Study:** [Real-world scenario for discussion]
- **Action Planning:** [Individual reflection on applying learnings]

### Evaluation Quiz
[5-7 multiple choice questions to assess understanding]

### Key Takeaways
- [Takeaway 1]
- [Takeaway 2]
- [Takeaway 3]

### Follow-Up & Reinforcement
- 30-day check-in questions
- Resource links for continued learning
- Peer accountability pairing suggestions

Format everything in clean markdown.`
            }
          ],
          max_tokens: 3000,
          temperature: 0.7,
        }),
      });
      const data = await res.json();
      setOutput(data.content || data.error || 'Generation failed.');
    } catch (err: unknown) {
      setOutput('Error: ' + String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="inline-block text-5xl mb-4">🏢</div>
          <h1 className="text-4xl font-bold text-amber-400 mb-2">Corporate Training Module</h1>
          <p className="text-gray-400">Build professional training modules with objectives and activities</p>
        </div>

        <form onSubmit={generate} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Training Topic</label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., Conflict Resolution, Data Privacy, Project Management Basics"
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500/60 focus:border-amber-500 transition"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Employee Level</label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-amber-500/60 focus:border-amber-500 transition"
              >
                <option value="New Hires">New Hires</option>
                <option value="All Levels">All Levels</option>
                <option value="Mid-Level">Mid-Level</option>
                <option value="Managers">Managers</option>
                <option value="Senior Leadership">Senior Leadership</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Duration</label>
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-amber-500/60 focus:border-amber-500 transition"
              >
                <option value="30 minutes">30 minutes</option>
                <option value="60 minutes">60 minutes</option>
                <option value="90 minutes">90 minutes</option>
                <option value="120 minutes">120 minutes</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-amber-600 hover:bg-amber-500 disabled:bg-amber-800 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-xl transition duration-200"
          >
            {loading ? 'Building Module...' : 'Generate Training Module'}
          </button>
        </form>

        {output && (
          <div className="mt-8 bg-gray-900/60 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-amber-400 mb-4">Training Module</h2>
            <pre className="whitespace-pre-wrap text-gray-300 text-sm font-mono leading-relaxed bg-gray-950/50 rounded-xl p-4 overflow-x-auto">{output}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
