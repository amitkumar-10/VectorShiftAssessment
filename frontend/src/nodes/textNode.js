// textNode.js - Text node with dynamic sizing & variable handle detection
import { useState, useEffect, useRef } from 'react';
import { Handle, Position } from 'reactflow';
import { BaseNode, NodeField, NodeTextarea } from './BaseNode';

const VARIABLE_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

function extractVariables(text) {
  const vars = [];
  const seen = new Set();
  let match;
  const re = new RegExp(VARIABLE_REGEX.source, 'g');
  while ((match = re.exec(text)) !== null) {
    if (!seen.has(match[1])) {
      seen.add(match[1]);
      vars.push(match[1]);
    }
  }
  return vars;
}

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [dimensions, setDimensions] = useState({ width: 220, height: 'auto' });
  const textareaRef = useRef(null);

  const variables = extractVariables(currText);

  // Auto-resize textarea
  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = 'auto';
    const newH = Math.max(60, ta.scrollHeight);
    ta.style.height = `${newH}px`;

    // Width: grow with longest line
    const lines = currText.split('\n');
    const longest = Math.max(...lines.map(l => l.length));
    const newW = Math.max(220, Math.min(500, 180 + longest * 7));
    setDimensions({ width: newW });
  }, [currText]);

  return (
    <BaseNode
      type="text"
      title="Text"
      style={{ width: dimensions.width }}
      outputs={[{ id: `${id}-output`, label: 'output' }]}
    >
      {/* Dynamic variable handles */}
      {variables.map((varName, i) => {
        const topPct = ((i + 1) / (variables.length + 1)) * 100;
        return (
          <div key={varName}>
            <Handle
              type="target"
              position={Position.Left}
              id={`${id}-${varName}`}
              style={{ top: `${topPct}%`, background: 'var(--accent2)', border: '2px solid var(--bg)' }}
            />
            <span style={{
              position: 'absolute',
              left: 12,
              top: `calc(${topPct}% - 7px)`,
              fontSize: 9,
              color: 'var(--accent2)',
              pointerEvents: 'none',
              whiteSpace: 'nowrap',
            }}>
              {varName}
            </span>
          </div>
        );
      })}

      <NodeField label="Text Content">
        <NodeTextarea
          ref={textareaRef}
          value={currText}
          onChange={e => setCurrText(e.target.value)}
          style={{ width: '100%', minHeight: 60 }}
          placeholder="Use {{variable}} syntax to create inputs..."
        />
      </NodeField>

      {variables.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 4 }}>
          {variables.map(v => (
            <span key={v} style={{
              fontSize: 10, padding: '2px 6px',
              background: 'rgba(232,121,249,0.12)',
              border: '1px solid rgba(232,121,249,0.3)',
              borderRadius: 4, color: 'var(--accent2)',
            }}>
              {`{{${v}}}`}
            </span>
          ))}
        </div>
      )}
    </BaseNode>
  );
};
