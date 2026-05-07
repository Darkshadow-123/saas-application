import React, { useEffect, useState } from 'react';
import { subscriptions as subsApi } from '../../services/api';
import Loading from '../../components/common/Loading';

const PLANS = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    features: ['Up to 3 projects', '5 members per project', 'Basic support'],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 29,
    features: [
      'Unlimited projects',
      '50 members per project',
      'Priority support',
      'Advanced analytics',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 99,
    features: [
      'Unlimited everything',
      'Unlimited members',
      'Dedicated support',
      'Custom integrations',
      'SLA guarantee',
    ],
  },
];

const BillingPage: React.FC = () => {
  const [subscription, setSubscription] = useState<any>(null);
  const [invoices, setInvoices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    Promise.all([subsApi.getMine(), subsApi.getInvoices()])
      .then(([subRes, invRes]) => {
        setSubscription(subRes.data);
        setInvoices(invRes.data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handlePlanChange = async (planId: string) => {
    try {
      const res = await subsApi.updatePlan(planId);
      setSubscription(res.data);
      setMessage(res.message || 'Plan updated!');
      setTimeout(() => setMessage(''), 3000);
      const invRes = await subsApi.getInvoices();
      setInvoices(invRes.data);
    } catch (err: any) {
      setMessage(err.message || 'Failed to update plan');
    }
  };

  const handleCancel = async () => {
    if (!window.confirm('Cancel your subscription?')) return;
    try {
      const res = await subsApi.cancel();
      setSubscription(res.data);
      setMessage(res.message || 'Subscription canceled');
      setTimeout(() => setMessage(''), 3000);
    } catch (err: any) {
      setMessage(err.message || 'Failed to cancel');
    }
  };

  if (loading) return <Loading />;

  return (
    <div style={styles.container}>
      <h1>Billing & Subscription</h1>

      {message && <div style={styles.message}>{message}</div>}

      {subscription && (
        <div style={styles.currentPlan}>
          <h2>Current Plan: {subscription.plan}</h2>
          <p>Status: {subscription.status}</p>
          <p>
            Period:{' '}
            {new Date(subscription.currentPeriodStart).toLocaleDateString()} -{' '}
            {new Date(subscription.currentPeriodEnd).toLocaleDateString()}
          </p>
          {subscription.status === 'active' && subscription.plan !== 'free' && (
            <button onClick={handleCancel} style={styles.cancelBtn}>
              Cancel Subscription
            </button>
          )}
        </div>
      )}

      <h2>Available Plans</h2>
      <div style={styles.plans}>
        {PLANS.map((plan) => (
          <div
            key={plan.id}
            style={{
              ...styles.planCard,
              border:
                subscription?.plan === plan.id
                  ? '2px solid #e94560'
                  : '2px solid transparent',
            }}
          >
            <h3 style={styles.planName}>{plan.name}</h3>
            <p style={styles.price}>
              ${plan.price}
              <span style={styles.period}>/month</span>
            </p>
            <ul style={styles.features}>
              {plan.features.map((f, i) => (
                <li key={i} style={styles.feature}>
                  ✓ {f}
                </li>
              ))}
            </ul>
            {subscription?.plan !== plan.id && (
              <button
                onClick={() => handlePlanChange(plan.id)}
                style={styles.selectBtn}
              >
                {plan.price === 0 ? 'Stay Free' : `Upgrade to ${plan.name}`}
              </button>
            )}
            {subscription?.plan === plan.id && (
              <p style={styles.currentLabel}>Current Plan</p>
            )}
          </div>
        ))}
      </div>

      <h2>Billing History</h2>
      <div style={styles.invoices}>
        {invoices.length === 0 ? (
          <p>No invoices yet.</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Date</th>
                <th style={styles.th}>Amount</th>
                <th style={styles.th}>Status</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => (
                <tr key={inv.id}>
                  <td style={styles.td}>
                    {new Date(inv.issuedAt).toLocaleDateString()}
                  </td>
                  <td style={styles.td}>${inv.amount}</td>
                  <td style={styles.td}>
                    <span
                      style={{
                        ...styles.statusBadge,
                        background:
                          inv.status === 'paid'
                            ? '#4caf50'
                            : inv.status === 'pending'
                            ? '#ff9800'
                            : '#f44336',
                      }}
                    >
                      {inv.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem 1rem',
  },
  message: {
    background: '#4caf50',
    color: '#fff',
    padding: '1rem',
    borderRadius: '6px',
    marginBottom: '1rem',
  },
  currentPlan: {
    background: '#fff',
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    marginBottom: '2rem',
  },
  cancelBtn: {
    background: '#f44336',
    color: '#fff',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    marginTop: '1rem',
  },
  plans: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '1.5rem',
    marginBottom: '2rem',
  },
  planCard: {
    background: '#fff',
    padding: '2rem',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    textAlign: 'center',
  },
  planName: {
    color: '#1a1a2e',
    marginBottom: '0.5rem',
  },
  price: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    color: '#e94560',
    margin: '1rem 0',
  },
  period: {
    fontSize: '1rem',
    color: '#999',
  },
  features: {
    listStyle: 'none',
    padding: 0,
    margin: '1rem 0',
    textAlign: 'left',
  },
  feature: {
    padding: '0.5rem 0',
    color: '#555',
  },
  selectBtn: {
    background: '#1a1a2e',
    color: '#fff',
    border: 'none',
    padding: '0.75rem 1.5rem',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '1rem',
    width: '100%',
    marginTop: '1rem',
  },
  currentLabel: {
    color: '#e94560',
    fontWeight: 'bold',
    marginTop: '1rem',
  },
  invoices: {
    background: '#fff',
    borderRadius: '8px',
    padding: '1rem',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  th: {
    textAlign: 'left',
    padding: '0.75rem',
    borderBottom: '2px solid #eee',
    color: '#666',
  },
  td: {
    padding: '0.75rem',
    borderBottom: '1px solid #eee',
  },
  statusBadge: {
    color: '#fff',
    padding: '0.2rem 0.6rem',
    borderRadius: '10px',
    fontSize: '0.85rem',
  },
};

export default BillingPage;
