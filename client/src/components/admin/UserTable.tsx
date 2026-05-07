import React from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  subscription?: { plan: string };
  createdAt: string;
}

interface UserTableProps {
  users: User[];
  onRoleChange: (userId: string, role: string) => void;
  onDelete: (userId: string) => void;
}

const UserTable: React.FC<UserTableProps> = ({ users, onRoleChange, onDelete }) => {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Name</th>
            <th style={styles.th}>Email</th>
            <th style={styles.th}>Role</th>
            <th style={styles.th}>Plan</th>
            <th style={styles.th}>Joined</th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td style={styles.td}>{user.name}</td>
              <td style={styles.td}>{user.email}</td>
              <td style={styles.td}>
                <select
                  value={user.role}
                  onChange={(e) => onRoleChange(user.id, e.target.value)}
                  style={styles.select}
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                  <option value="guest">Guest</option>
                </select>
              </td>
              <td style={styles.td}>
                {user.subscription?.plan || 'free'}
              </td>
              <td style={styles.td}>
                {new Date(user.createdAt).toLocaleDateString()}
              </td>
              <td style={styles.td}>
                <button
                  onClick={() => onDelete(user.id)}
                  style={styles.deleteBtn}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    background: '#fff',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  th: {
    background: '#1a1a2e',
    color: '#fff',
    padding: '0.75rem',
    textAlign: 'left',
  },
  td: {
    padding: '0.75rem',
    borderBottom: '1px solid #eee',
  },
  select: {
    padding: '0.3rem',
    borderRadius: '4px',
    border: '1px solid #ccc',
  },
  deleteBtn: {
    background: '#f44336',
    color: '#fff',
    border: 'none',
    padding: '0.4rem 0.75rem',
    borderRadius: '4px',
    cursor: 'pointer',
  },
};

export default UserTable;
