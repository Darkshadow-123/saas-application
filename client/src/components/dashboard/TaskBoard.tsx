import React from 'react';

interface Task {
  id: string;
  title: string;
  status: string;
  priority: string;
  assignedTo?: { name: string } | string;
}

interface TaskBoardProps {
  tasks: Task[];
  onStatusChange: (taskId: string, status: string) => void;
}

const COLUMNS = [
  { key: 'todo', label: 'To Do' },
  { key: 'in_progress', label: 'In Progress' },
  { key: 'review', label: 'Review' },
  { key: 'done', label: 'Done' },
];

const PRIORITY_COLORS: Record<string, string> = {
  low: '#8bc34a',
  medium: '#ff9800',
  high: '#f44336',
  urgent: '#9c27b0',
};

const TaskBoard: React.FC<TaskBoardProps> = ({ tasks, onStatusChange }) => {
  return (
    <div style={styles.board}>
      {COLUMNS.map((col) => (
        <div key={col.key} style={styles.column}>
          <h3 style={styles.columnHeader}>{col.label}</h3>
          {tasks
            .filter((t) => t.status === col.key)
            .map((task) => (
              <div key={task.id} style={styles.card}>
                <div style={styles.cardHeader}>
                  <span
                    style={{
                      ...styles.priority,
                      background: PRIORITY_COLORS[task.priority] || '#999',
                    }}
                  >
                    {task.priority}
                  </span>
                </div>
                <h4 style={styles.taskTitle}>{task.title}</h4>
                {typeof task.assignedTo === 'object' && task.assignedTo && (
                  <p style={styles.assignee}>{task.assignedTo.name}</p>
                )}
                <div style={styles.actions}>
                  {col.key !== 'todo' && (
                    <button
                      onClick={() => onStatusChange(task.id, COLUMNS[COLUMNS.indexOf(col) - 1].key)}
                      style={styles.moveBtn}
                    >
                      ←
                    </button>
                  )}
                  {col.key !== 'done' && (
                    <button
                      onClick={() => onStatusChange(task.id, COLUMNS[COLUMNS.indexOf(col) + 1].key)}
                      style={styles.moveBtn}
                    >
                      →
                    </button>
                  )}
                </div>
              </div>
            ))}
        </div>
      ))}
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  board: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '1rem',
  },
  column: {
    background: '#f5f5f5',
    borderRadius: '8px',
    padding: '1rem',
    minHeight: '300px',
  },
  columnHeader: {
    textAlign: 'center',
    margin: '0 0 1rem',
    color: '#1a1a2e',
  },
  card: {
    background: '#fff',
    borderRadius: '6px',
    padding: '0.75rem',
    marginBottom: '0.75rem',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  },
  cardHeader: {
    marginBottom: '0.5rem',
  },
  priority: {
    fontSize: '0.75rem',
    color: '#fff',
    padding: '0.15rem 0.5rem',
    borderRadius: '10px',
    textTransform: 'uppercase',
  },
  taskTitle: {
    margin: '0 0 0.5rem',
    fontSize: '0.95rem',
  },
  assignee: {
    fontSize: '0.8rem',
    color: '#666',
    margin: '0 0 0.5rem',
  },
  actions: {
    display: 'flex',
    justifyContent: 'center',
    gap: '0.5rem',
  },
  moveBtn: {
    background: '#e0e0e0',
    border: 'none',
    padding: '0.25rem 0.5rem',
    borderRadius: '4px',
    cursor: 'pointer',
  },
};

export default TaskBoard;
