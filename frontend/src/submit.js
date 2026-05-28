import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { useState } from 'react';

const selector = (state) => ({ nodes: state.nodes, edges: state.edges });

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async () => {
    setLoading(true);
    setResult(null);
    setError(null);
    try {
      const resp = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });
      if (!resp.ok) throw new Error(`Server error: ${resp.status}`);
      const data = await resp.json();
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      background: 'var(--surface)',
      borderTop: '1px solid var(--border)',
      padding: '10px 20px',
      display: 'flex',
      alignItems: 'center',
      gap: 16,
    }}>
      <button
        onClick={handleSubmit}
        disabled={loading}
        style={{
          padding: '8px 24px',
          background: loading ? 'var(--surface2)' : 'var(--accent)',
          color: '#fff',
          border: 'none',
          borderRadius: 8,
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 13,
          fontWeight: 600,
          cursor: loading ? 'wait' : 'pointer',
          letterSpacing: '0.02em',
          transition: 'all 0.15s',
        }}
        onMouseEnter={e => { if (!loading) e.currentTarget.style.opacity = '0.85'; }}
        onMouseLeave={e => { e.currentTarget.style.opacity = '1'; }}
      >
        {loading ? 'Analyzing…' : 'Run Pipeline'}
      </button>

      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
        {nodes.length} node{nodes.length !== 1 ? 's' : ''} · {edges.length} edge{edges.length !== 1 ? 's' : ''}
      </div>

      {/* Result badge */}
      {result && (
        <div style={{
          display: 'flex',
          gap: 10,
          alignItems: 'center',
          padding: '6px 14px',
          background: result.is_dag ? 'rgba(74,222,128,0.1)' : 'rgba(248,113,113,0.1)',
          border: `1px solid ${result.is_dag ? 'rgba(74,222,128,0.3)' : 'rgba(248,113,113,0.3)'}`,
          borderRadius: 8,
          animation: 'fadeIn 0.3s ease',
        }}>
          <span style={{ fontSize: 12, color: 'var(--text)' }}>
            <b>{result.num_nodes}</b> nodes · <b>{result.num_edges}</b> edges
          </span>
          <span style={{
            fontSize: 11, fontWeight: 600,
            color: result.is_dag ? '#4ade80' : '#f87171',
          }}>
            {result.is_dag ? '✓ Valid DAG' : '⚠ Contains Cycle'}
          </span>
        </div>
      )}

      {/* Error */}
      {error && (
        <div style={{
          padding: '6px 14px',
          background: 'rgba(248,113,113,0.1)',
          border: '1px solid rgba(248,113,113,0.3)',
          borderRadius: 8, fontSize: 12, color: '#f87171',
        }}>
          {error}
        </div>
      )}

      <style>{`@keyframes fadeIn { from { opacity:0; transform:translateY(4px); } to { opacity:1; transform:none; } }`}</style>
    </div>
  );
};
