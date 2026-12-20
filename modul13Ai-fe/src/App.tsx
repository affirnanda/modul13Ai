import { useEffect, useState } from 'react';
import { AiTaskComposer } from './components/AiTaskComposer';
import { TaskForm } from './components/TaskForm';
import { api, ApiError } from './lib/api';
import type { CreateTaskInput, Task } from './types/task';

export default function App() {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('token'));
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [tasks, setTasks] = useState<Task[]>([]);
  const [aiDraft, setAiDraft] = useState<CreateTaskInput | null>(null);
  const [loadingTasks, setLoadingTasks] = useState(false);

  const fetchTasks = async () => {
    setLoadingTasks(true);
    try {
      const data = await api.get<Task[]>('/tasks');
      setTasks(data);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        handleLogout();
      }
    } finally {
      setLoadingTasks(false);
    }
  };

  useEffect(() => {
    if (token) fetchTasks();
  }, [token]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    try {
      const endpoint = isRegister ? '/auth/register' : '/auth/login';
      const res = await api.post<{ accessToken: string }>(endpoint, { email, password });
      localStorage.setItem('token', res.accessToken);
      setToken(res.accessToken);
    } catch (err) {
      setAuthError(err instanceof ApiError ? err.message : 'Autentikasi gagal');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setTasks([]);
  };

  const handleCreateTask = async (input: CreateTaskInput) => {
    const created = await api.post<Task>('/tasks', input);
    setTasks((prev) => [created, ...prev]);
    setAiDraft(null);
  };

  const handleToggleDone = async (task: Task) => {
    const updated = await api.patch<Task>(`/tasks/${task.id}`, { done: !task.done });
    setTasks((prev) => prev.map((t) => (t.id === task.id ? updated : t)));
  };

  const handleDelete = async (id: string) => {
    await api.delete(`/tasks/${id}`);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  if (!token) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <form
          onSubmit={handleAuth}
          className="bg-white p-6 rounded-xl border border-gray-200 w-full max-w-sm space-y-4 shadow-sm"
        >
          <h1 className="text-xl font-bold text-gray-900">
            {isRegister ? 'Daftar Akun (modul13Ai)' : 'Login modul13Ai'}
          </h1>
          {authError && <p className="text-red-600 text-xs">{authError}</p>}
          <input
            type="email"
            required
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
          />
          <input
            type="password"
            required
            placeholder="Password (min. 8 karakter)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg text-sm font-medium cursor-pointer"
          >
            {isRegister ? 'Register' : 'Login'}
          </button>
          <button
            type="button"
            onClick={() => setIsRegister(!isRegister)}
            className="w-full text-xs text-gray-500 hover:underline cursor-pointer"
          >
            {isRegister ? 'Sudah punya akun? Login' : 'Belum punya akun? Register'}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">modul13Ai — Task Manager</h1>
            <p className="text-xs text-gray-500">Praktikum Modul 13: Integrasi AI Berbasis API</p>
          </div>
          <button onClick={handleLogout} className="text-sm text-red-600 hover:underline cursor-pointer">
            Logout
          </button>
        </header>

        <AiTaskComposer onParsed={setAiDraft} />

        <TaskForm
          key={aiDraft ? JSON.stringify(aiDraft) : 'empty'}
          onSubmit={handleCreateTask}
          initialValues={aiDraft ?? undefined}
        />

        <section className="space-y-2.5">
          <h2 className="text-sm font-semibold text-gray-700">Daftar Task ({tasks.length})</h2>
          {loadingTasks ? (
            <p className="text-sm text-gray-500">Memuat task...</p>
          ) : tasks.length === 0 ? (
            <p className="text-sm text-gray-400">Belum ada task.</p>
          ) : (
            tasks.map((task) => (
              <div
                key={task.id}
                className="bg-white border border-gray-200 rounded-lg p-3.5 flex items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={task.done}
                    onChange={() => handleToggleDone(task)}
                    className="mt-1 h-4 w-4 rounded border-gray-300"
                  />
                  <div>
                    <p
                      className={`text-sm font-medium ${
                        task.done ? 'line-through text-gray-400' : 'text-gray-900'
                      }`}
                    >
                      {task.title}
                    </p>
                    {task.description && <p className="text-xs text-gray-500">{task.description}</p>}
                    <div className="flex gap-2 mt-1 text-xs text-gray-500">
                      <span className="uppercase font-semibold">{task.priority}</span>
                      {task.dueDate && (
                        <span>• Deadline: {new Date(task.dueDate).toLocaleDateString('id-ID')}</span>
                      )}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => handleDelete(task.id)}
                  className="text-xs text-red-500 hover:text-red-700 cursor-pointer"
                >
                  Hapus
                </button>
              </div>
            ))
          )}
        </section>
      </div>
    </div>
  );
}
