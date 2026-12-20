import { useState } from 'react';
import type { CreateTaskInput, Priority } from '../types/task';

interface TaskFormProps {
  onSubmit: (data: CreateTaskInput) => Promise<void>;
  initialValues?: CreateTaskInput;
}

function normalizeDateInput(value?: string | null): string {
  if (!value) return '';
  const sliced = value.slice(0, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(sliced) && !Number.isNaN(Date.parse(sliced))
    ? sliced
    : '';
}

export function TaskForm({ onSubmit, initialValues }: TaskFormProps) {
  const [title, setTitle] = useState(initialValues?.title ?? '');
  const [description, setDescription] = useState(initialValues?.description ?? '');
  const [dueDate, setDueDate] = useState(normalizeDateInput(initialValues?.dueDate));
  const [priority, setPriority] = useState<Priority>(
    initialValues?.priority && ['low', 'medium', 'high'].includes(initialValues.priority)
      ? initialValues.priority
      : 'medium',
  );
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setSubmitting(true);
    try {
      await onSubmit({
        title: title.trim(),
        description: description.trim() || undefined,
        dueDate: dueDate ? new Date(dueDate).toISOString() : undefined,
        priority,
      });
      setTitle('');
      setDescription('');
      setDueDate('');
      setPriority('medium');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-gray-200 rounded-xl p-4 mb-6 space-y-3 shadow-sm"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-800">Detail Task</h3>
        {initialValues && (
          <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full font-medium">
            Draft dari AI — silakan tinjau sebelum simpan
          </span>
        )}
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">Judul Task *</label>
        <input
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Judul tugas..."
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">Deskripsi</label>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Catatan tambahan (opsional)"
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Tenggat Waktu</label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Prioritas</label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm bg-white"
          >
            <option value="low">Low (Rendah)</option>
            <option value="medium">Medium (Sedang)</option>
            <option value="high">High (Tinggi)</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium py-2.5 rounded-lg transition cursor-pointer"
      >
        {submitting ? 'Menyimpan...' : 'Tambah Task'}
      </button>
    </form>
  );
}
