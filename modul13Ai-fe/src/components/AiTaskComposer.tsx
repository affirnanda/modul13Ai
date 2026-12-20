import { useState } from 'react';
import { api, ApiError } from '../lib/api';
import type { CreateTaskInput } from '../types/task';

interface AiTaskComposerProps {
  onParsed: (draft: CreateTaskInput) => void;
}

export function AiTaskComposer({ onParsed }: AiTaskComposerProps) {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim().length < 3) return;

    setLoading(true);
    setError(null);
    try {
      const draft = await api.post<CreateTaskInput>('/ai/parse-task', { text });
      onParsed(draft);
      setText('');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Gagal memproses dengan AI');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 mb-6">
      <label htmlFor="ai-prompt" className="block text-sm font-semibold text-indigo-950 mb-1">
        Buat Task dari Bahasa Natural (AI)
      </label>
      <textarea
        id="ai-prompt"
        rows={2}
        className="w-full rounded-lg border border-indigo-300 p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
        placeholder="Contoh: besok saya harus belajar Prisma, deadline Jumat, prioritas tinggi"
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={loading}
      />
      {error && (
        <p role="alert" className="text-red-600 text-xs mt-1.5">
          {error}
        </p>
      )}
      <div className="flex justify-end mt-2.5">
        <button
          type="submit"
          disabled={loading || text.trim().length < 3}
          className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white text-sm font-medium px-4 py-2 rounded-lg transition cursor-pointer"
        >
          {loading ? 'Memproses...' : 'Buat dengan AI'}
        </button>
      </div>
    </form>
  );
}
