import React, { useEffect, useState } from 'react';
import { useAuth } from '../../utils/auth';
import { projects as projectsApi } from '../../services/api';
import ProjectCard from '../../components/dashboard/ProjectCard';
import Loading from '../../components/common/Loading';

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [projectList, setProjectList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    projectsApi
      .getAll({ limit: 5 })
      .then((res) => setProjectList(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleEdit = (id: string) => {
    window.location.href = `/projects/${id}`;
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this project?')) return;
    try {
      await projectsApi.delete(id);
      setProjectList((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      console.error('Delete failed', err);
    }
  };

  if (loading) return <Loading />;

  return (
    <div style={styles.container}>
      <div style={styles.welcome}>
        <h1>Welcome back, {user?.name}!</h1>
        <p style={styles.subtitle}>
          {user?.subscription?.plan === 'free'
            ? 'You are on the Free plan. Upgrade to Pro for more features.'
            : `You are on the ${user?.subscription?.plan} plan.`}
        </p>
      </div>

      <section style={styles.section}>
        <h2>Recent Projects</h2>
        <div style={styles.grid}>
          {projectList.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
        {projectList.length === 0 && (
          <p style={styles.empty}>No projects yet. Create your first project!</p>
        )}
      </section>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem 1rem',
  },
  welcome: {
    marginBottom: '2rem',
  },
  subtitle: {
    color: '#666',
  },
  section: {
    marginBottom: '2rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '1rem',
  },
  empty: {
    color: '#999',
    textAlign: 'center',
    padding: '2rem',
  },
};

export default DashboardPage;
