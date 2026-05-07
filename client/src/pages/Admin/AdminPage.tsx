import React, { useEffect, useState } from 'react';
import { admin as adminApi } from '../../services/api';
import UserTable from '../../components/admin/UserTable';
import Loading from '../../components/common/Loading';

const AdminPage: React.FC = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchData = async (p: number) => {
    setLoading(true);
    try {
      const [usersRes, analyticsRes] = await Promise.all([
        adminApi.getUsers({ page: p, limit: 10 }),
        adminApi.getAnalytics(),
      ]);
      setUsers(usersRes.data);
      setTotalPages(usersRes.totalPages);
      setAnalytics(analyticsRes.data);
    } catch (err) {
      console.error('Failed to fetch admin data', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(page);
  }, [page]);

  const handleRoleChange = async (userId: string, role: string) => {
    try {
      await adminApi.updateUserRole(userId, role);
      setUsers((prev) =>
        prev.map((u) => (u.id === userId ? { ...u, role } : u))
      );
    } catch (err) {
      console.error('Role update failed', err);
    }
  };

  const handleDelete = async (userId: string) => {
    if (!window.confirm('Delete this user and all their data?')) return;
    try {
      await adminApi.deleteUser(userId);
      setUsers((prev) => prev.filter((u) => u.id !== userId));
    } catch (err) {
      console.error('Delete failed', err);
    }
  };

  if (loading && !analytics) return <Loading />;

  return (
    <div style={styles.container}>
      <h1>Admin Dashboard</h1>

      {analytics && (
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <h3>{analytics.totalUsers}</h3>
            <p>Total Users</p>
          </div>
          <div style={styles.statCard}>
            <h3>{analytics.totalProjects}</h3>
            <p>Total Projects</p>
          </div>
          <div style={styles.statCard}>
            <h3>{analytics.activeSubscriptions}</h3>
            <p>Active Subscriptions</p>
          </div>
          <div style={styles.statCard}>
            <h3>${analytics.totalRevenue}</h3>
            <p>Total Revenue</p>
          </div>
        </div>
      )}

      <section style={styles.section}>
        <h2>Plan Distribution</h2>
        {analytics?.planDistribution && (
          <div style={styles.planGrid}>
            {analytics.planDistribution.map((p: any) => (
              <div key={p._id} style={styles.planCard}>
                <strong>{p._id}</strong>: {p.count} users
              </div>
            ))}
          </div>
        )}
      </section>

      <section style={styles.section}>
        <h2>User Management</h2>
        <UserTable
          users={users}
          onRoleChange={handleRoleChange}
          onDelete={handleDelete}
        />
        <div style={styles.pagination}>
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            style={styles.pageBtn}
          >
            Previous
          </button>
          <span>
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            style={styles.pageBtn}
          >
            Next
          </button>
        </div>
      </section>

      {analytics?.recentUsers && (
        <section style={styles.section}>
          <h2>Recent Users</h2>
          <ul style={styles.recentList}>
            {analytics.recentUsers.map((u: any, i: number) => (
              <li key={i} style={styles.recentItem}>
                {u.name} ({u.email}) - Joined{' '}
                {new Date(u.createdAt).toLocaleDateString()}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem 1rem',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '1rem',
    marginBottom: '2rem',
  },
  statCard: {
    background: '#fff',
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    textAlign: 'center',
  },
  section: {
    marginBottom: '2rem',
  },
  planGrid: {
    display: 'flex',
    gap: '1rem',
  },
  planCard: {
    background: '#fff',
    padding: '1rem',
    borderRadius: '6px',
    boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
  },
  pagination: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '1rem',
    marginTop: '1rem',
  },
  pageBtn: {
    background: '#1a1a2e',
    color: '#fff',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  recentList: {
    listStyle: 'none',
    padding: 0,
  },
  recentItem: {
    background: '#fff',
    padding: '0.75rem',
    marginBottom: '0.5rem',
    borderRadius: '4px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  },
};

export default AdminPage;
