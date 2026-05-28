// BaseNode.js - Core abstraction for all pipeline nodes
import { Handle, Position } from 'reactflow';

const TYPE_COLORS = {
  input:     { accent: '#38bdf8', glyph: '⬇' },
  output:    { accent: '#4ade80', glyph: '⬆' },
  llm:       { accent: '#a78bfa', glyph: '✦' },
  text:      { accent: '#fb923c', glyph: '¶' },
  filter:    { accent: '#f472b6', glyph: '⊙' },
  transform: { accent: '#34d399', glyph: '⇌' },
  condition: { accent: '#fbbf24', glyph: '⊕' },
  merge:     { accent: '#f87171', glyph: '⊗' },
  api:       { accent: '#818cf8', glyph: '⌁' },
};

const styles = {
  node: (accent) => ({
    background: 'var(--node-bg)',
    border: `1px solid var(--border)`,
    borderRadius: 12,
    minWidth: 200,
    fontFamily: "'DM Sans', sans-serif",
    position: 'relative',
    overflow: 'visible',
    transition: 'border-color 0.2s',
  }),
  header: (accent) => ({
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '10px 14px 8px',
    borderBottom: `1px solid var(--border)`,
    background: `linear-gradient(135deg, ${accent}18 0%, transparent 100%)`,
    borderRadius: '12px 12px 0 0',
  }),
  glyph: (accent) => ({
    width: 24, height: 24,
    background: `${accent}22`,
    border: `1px solid ${accent}55`,
    borderRadius: 6,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 11, color: accent,
    flexShrink: 0,
  }),
  title: {
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: 'var(--text-muted)',
    flex: 1,
  },
  body: { padding: '10px 14px 12px' },
  field: { marginBottom: 8 },
  label: {
    display: 'block',
    fontSize: 10,
    fontWeight: 500,
    color: 'var(--text-muted)',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  input: {
    width: '100%',
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 6,
    color: 'var(--text)',
    fontSize: 12,
    padding: '5px 8px',
    outline: 'none',
    transition: 'border-color 0.15s',
    fontFamily: "'DM Sans', sans-serif",
  },
  select: {
    width: '100%',
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 6,
    color: 'var(--text)',
    fontSize: 12,
    padding: '5px 8px',
    outline: 'none',
    cursor: 'pointer',
    fontFamily: "'DM Sans', sans-serif",
  },
  textarea: {
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 6,
    color: 'var(--text)',
    fontSize: 12,
    padding: '6px 8px',
    outline: 'none',
    resize: 'none',
    fontFamily: "'Space Mono', monospace",
    fontSize: 11,
    lineHeight: 1.6,
  },
  handleLabel: {
    position: 'absolute',
    fontSize: 9,
    color: 'var(--text-muted)',
    pointerEvents: 'none',
    whiteSpace: 'nowrap',
  },
  badge: (accent) => ({
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    fontSize: 10,
    color: accent,
    background: `${accent}15`,
    border: `1px solid ${accent}30`,
    borderRadius: 4,
    padding: '2px 6px',
    fontWeight: 500,
  }),
};

/**
 * BaseNode - Create a styled pipeline node.
 *
 * @param {string}   type      - Node type key (maps to color/glyph)
 * @param {string}   title     - Display title
 * @param {ReactNode} children - Field content
 * @param {Array}    inputs    - [{ id, label, top? }]
 * @param {Array}    outputs   - [{ id, label, top? }]
 * @param {number}   [width]   - Override width
 */
export const BaseNode = ({
  type = 'transform',
  title,
  children,
  inputs = [],
  outputs = [],
  width,
  style = {},
}) => {
  const { accent, glyph } = TYPE_COLORS[type] || TYPE_COLORS.transform;

  return (
    <div style={{ ...styles.node(accent), width: width || 'auto', minWidth: 200, ...style }}>
      {/* Header */}
      <div style={styles.header(accent)}>
        <div style={styles.glyph(accent)}>{glyph}</div>
        <span style={styles.title}>{title}</span>
      </div>

      {/* Handles - Left (inputs) */}
      {inputs.map((h, i) => {
        const topPct = h.top !== undefined ? h.top : ((i + 1) / (inputs.length + 1)) * 100;
        return (
          <div key={h.id}>
            <Handle
              type="target"
              position={Position.Left}
              id={h.id}
              style={{ top: `${topPct}%` }}
            />
            {h.label && (
              <span style={{ ...styles.handleLabel, left: 12, top: `calc(${topPct}% - 7px)` }}>
                {h.label}
              </span>
            )}
          </div>
        );
      })}

      {/* Handles - Right (outputs) */}
      {outputs.map((h, i) => {
        const topPct = h.top !== undefined ? h.top : ((i + 1) / (outputs.length + 1)) * 100;
        return (
          <div key={h.id}>
            <Handle
              type="source"
              position={Position.Right}
              id={h.id}
              style={{ top: `${topPct}%` }}
            />
            {h.label && (
              <span style={{ ...styles.handleLabel, right: 12, top: `calc(${topPct}% - 7px)`, textAlign: 'right' }}>
                {h.label}
              </span>
            )}
          </div>
        );
      })}

      {/* Body */}
      <div style={styles.body}>{children}</div>
    </div>
  );
};

// ---- Reusable field components ----

export const NodeField = ({ label, children }) => (
  <div style={styles.field}>
    {label && <label style={styles.label}>{label}</label>}
    {children}
  </div>
);

export const NodeInput = (props) => (
  <input
    style={styles.input}
    onFocus={e => e.target.style.borderColor = 'var(--accent)'}
    onBlur={e => e.target.style.borderColor = 'var(--border)'}
    {...props}
  />
);

export const NodeSelect = ({ children, ...props }) => (
  <select style={styles.select} {...props}>
    {children}
  </select>
);

export const NodeTextarea = ({ style: extraStyle, ...props }) => (
  <textarea
    style={{ ...styles.textarea, ...extraStyle }}
    onFocus={e => e.target.style.borderColor = 'var(--accent)'}
    onBlur={e => e.target.style.borderColor = 'var(--border)'}
    {...props}
  />
);

export const NodeBadge = ({ type, children }) => {
  const { accent } = TYPE_COLORS[type] || TYPE_COLORS.transform;
  return <span style={styles.badge(accent)}>{children}</span>;
};
