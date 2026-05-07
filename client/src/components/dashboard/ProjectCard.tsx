import React from 'react';

interface Project {
  id: string;
  name: string;
  description: string;
  status: string;
}

interface ProjectCardProps {
  project: Project;
  onEdit: (projectId: string) => void;
  onDelete: (projectId: string) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onEdit, onDelete }) => {
  return (
    <div style={styles.card}>
      <h3 style={styles.title}>{project.name}</h3>
      <p style={styles.description}>{project.description}</p>
      <div style={styles.status}>
        Status:{' '}
        <span
          style={{
            ...styles.badge,
            background:
              project.status === 'active'
                ? '#4caf50'
                : project.status === 'completed'
                ? '#2196f3'
                : '#ff9800',
          }}
        >
          {project.status}
        </span>
      </div>
      <div style={styles.actions}>
        <button onClick={() => onEdit(project.id)} style={styles.editBtn}>
          Edit
        </button>
        <button onClick={() => onDelete(project.id)} style={styles.deleteBtn}>
          Delete
        </button>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  card: {
    background: '#fff',
    borderRadius: '8px',
    padding: '1.5rem',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  title: {
    margin: '0 0 0.5rem',
    color: '#1a1a2e',
  },
  description: {
    color: '#666',
    margin: '0 0 1rem',
  },
  status: {
    marginBottom: '1rem',
  },
  badge: {
    color: '#fff',
    padding: '0.25rem 0.75rem',
    borderRadius: '12px',
    fontSize: '0.85rem',
  },
  actions: {
    display: 'flex',
    gap: '0.5rem',
  },
  editBtn: {
    background: '#2196f3',
    color: '#fff',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  deleteBtn: {
    background: '#f44336',
    color: '#fff',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
  },
};

export default ProjectCard;
