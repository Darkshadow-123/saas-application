import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { projects as projectsApi, tasks as tasksApi } from '../../services/api';
import TaskBoard from '../../components/dashboard/TaskBoard';
import Loading from '../../components/common/Loading';

const ProjectDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [project, setProject] = useState<any>(null);
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [taskForm, setTaskForm] = useState({
    title: '',
    description: '',
    assignedTo: '',
    priority: 'medium',
  });

  useEffect(() => {
    if (!id) return;
    Promise.all([
      projectsApi.getById(id),
      tasksApi.getAll({ projectId: id }),
    ])
      .then(([projectRes, tasksRes]) => {
        setProject(projectRes.data);
        setTasks(tasksRes.data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const handleStatusChange = async (taskId: string, status: string) => {
    try {
      await tasksApi.update(taskId, { status });
      setTasks((prev) =>
        prev.map((t) => (t.id === taskId ? { ...t, status } : t))
      );
    } catch (err) {
      console.error('Status update failed', err);
    }
  };

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    try {
      const res = await tasksApi.create({
        ...taskForm,
        projectId: id,
      });
      setTasks((prev) => [res.data, ...prev]);
      setShowTaskForm(false);
      setTaskForm({ title: '', description: '', assignedTo: '', priority: 'medium' });
    } catch (err) {
      console.error('Task creation failed', err);
    }
  };

  if (loading) return <Loading />;
  if (!project) return <p>Project not found</p>;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h1>{project.name}</h1>
          <p style={styles.description}>{project.description}</p>
        </div>
        <button
          onClick={() => setShowTaskForm(!showTaskForm)}
          style={styles.addBtn}
        >
          {showTaskForm ? 'Cancel' : '+ Add Task'}
        </button>
      </div>

      {showTaskForm && (
        <form onSubmit={handleCreateTask} style={styles.form}>
          <input
            placeholder="Task title"
            value={taskForm.title}
            onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
            style={styles.input}
            required
          />
          <textarea
            placeholder="Description"
            value={taskForm.description}
            onChange={(e) =>
              setTaskForm({ ...taskForm, description: e.target.value })
            }
            style={styles.textarea}
          />
          <select
            value={taskForm.priority}
            onChange={(e) =>
              setTaskForm({ ...taskForm, priority: e.target.value })
            }
            style={styles.input}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>
          <button type="submit" style={styles.submitBtn}>
            Create Task
          </button>
        </form>
      )}

      <TaskBoard tasks={tasks} onStatusChange={handleStatusChange} />
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem 1rem',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '2rem',
  },
  description: {
    color: '#666',
  },
  addBtn: {
    background: '#e94560',
    color: '#fff',
    border: 'none',
    padding: '0.75rem 1.5rem',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '1rem',
  },
  form: {
    background: '#fff',
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    marginBottom: '2rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  input: {
    padding: '0.75rem',
    borderRadius: '4px',
    border: '1px solid #ddd',
    fontSize: '1rem',
  },
  textarea: {
    padding: '0.75rem',
    borderRadius: '4px',
    border: '1px solid #ddd',
    fontSize: '1rem',
    minHeight: '80px',
    resize: 'vertical',
  },
  submitBtn: {
    background: '#4caf50',
    color: '#fff',
    border: 'none',
    padding: '0.75rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
  },
};

export default ProjectDetailPage;
