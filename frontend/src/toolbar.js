import { DraggableNode } from './draggableNode';

const NODES = [
  { type: 'customInput', label: 'Input',     color: '#38bdf8', glyph: '⬇' },
  { type: 'customOutput', label: 'Output',   color: '#4ade80', glyph: '⬆' },
  { type: 'llm',          label: 'LLM',      color: '#a78bfa', glyph: '✦' },
  { type: 'text',         label: 'Text',     color: '#fb923c', glyph: '¶' },
  { type: 'filter',       label: 'Filter',   color: '#f472b6', glyph: '⊙' },
  { type: 'transform',    label: 'Transform',color: '#34d399', glyph: '⇌' },
  { type: 'condition',    label: 'Condition',color: '#fbbf24', glyph: '⊕' },
  { type: 'merge',        label: 'Merge',    color: '#f87171', glyph: '⊗' },
  { type: 'api',          label: 'API Call', color: '#818cf8', glyph: '⌁' },
];

export const PipelineToolbar = () => {
  return (
    <div style={{
      background: 'var(--surface)',
      borderBottom: '1px solid var(--border)',
      padding: '0 20px',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      height: 56,
      userSelect: 'none',
    }}>
      {/* Logo */}
      <div style={{
        fontFamily: "'Space Mono', monospace",
        fontSize: 13,
        fontWeight: 700,
        color: 'var(--accent)',
        letterSpacing: '0.05em',
        marginRight: 16,
        paddingRight: 16,
        borderRight: '1px solid var(--border)',
        whiteSpace: 'nowrap',
      }}>
        VS Pipeline
      </div>

      {/* Nodes */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', flex: 1 }}>
        {NODES.map(n => (
          <DraggableNode key={n.type} type={n.type} label={n.label} color={n.color} glyph={n.glyph} />
        ))}
      </div>
    </div>
  );
};
