import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../utils/auth';

const HomePage: React.FC = () => {
  const { user } = useAuth();

  return (
    <div style={styles.container}>
      <section style={styles.hero}>
        <h1 style={styles.title}>SaaS Application Platform</h1>
        <p style={styles.subtitle}>
          A complete full-stack SaaS application with project management,
          subscription billing, and team collaboration.
        </p>
        {user ? (
          <Link to="/dashboard" style={styles.cta}>
            Go to Dashboard
          </Link>
        ) : (
          <div style={styles.ctaGroup}>
            <Link to="/register" style={styles.cta}>
              Get Started Free
            </Link>
            <Link to="/login" style={styles.ctaSecondary}>
              Sign In
            </Link>
          </div>
        )}
      </section>

      <section style={styles.features}>
        <div style={styles.featureCard}>
          <h3>Project Management</h3>
          <p>Create and manage projects with Kanban-style task boards.</p>
        </div>
        <div style={styles.featureCard}>
          <h3>Team Collaboration</h3>
          <p>Invite team members and collaborate in real-time.</p>
        </div>
        <div style={styles.featureCard}>
          <h3>Subscription Billing</h3>
          <p>Flexible pricing plans with automated billing.</p>
        </div>
        <div style={styles.featureCard}>
          <h3>Admin Dashboard</h3>
          <p>Full administrative control with analytics and user management.</p>
        </div>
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
  hero: {
    textAlign: 'center',
    padding: '4rem 0',
  },
  title: {
    fontSize: '3rem',
    color: '#1a1a2e',
    marginBottom: '1rem',
  },
  subtitle: {
    fontSize: '1.25rem',
    color: '#666',
    maxWidth: '600px',
    margin: '0 auto 2rem',
    lineHeight: 1.6,
  },
  ctaGroup: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
  },
  cta: {
    background: '#e94560',
    color: '#fff',
    padding: '1rem 2rem',
    borderRadius: '8px',
    textDecoration: 'none',
    fontSize: '1.1rem',
    display: 'inline-block',
  },
  ctaSecondary: {
    background: '#1a1a2e',
    color: '#fff',
    padding: '1rem 2rem',
    borderRadius: '8px',
    textDecoration: 'none',
    fontSize: '1.1rem',
    display: 'inline-block',
  },
  features: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '1.5rem',
    marginTop: '3rem',
  },
  featureCard: {
    background: '#fff',
    padding: '2rem',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
  },
};

export default HomePage;
