import { useState } from 'react';
import { BaseNode, NodeField, NodeSelect, NodeTextarea } from './BaseNode';

export const TransformNode = ({ id, data }) => {
  const [mode, setMode] = useState(data?.mode || 'javascript');
  const [code, setCode] = useState(data?.code || 'return input.toUpperCase();');

  return (
    <BaseNode
      type="transform"
      title="Transform"
      inputs={[{ id: `${id}-in`, label: 'input' }]}
      outputs={[{ id: `${id}-out`, label: 'output' }]}
    >
      <NodeField label="Mode">
        <NodeSelect value={mode} onChange={e => setMode(e.target.value)}>
          <option value="javascript">JavaScript</option>
          <option value="jinja">Jinja2</option>
          <option value="regex">RegEx Replace</option>
        </NodeSelect>
      </NodeField>
      <NodeField label="Code">
        <NodeTextarea
          value={code}
          onChange={e => setCode(e.target.value)}
          style={{ width: '100%', minHeight: 72 }}
        />
      </NodeField>
    </BaseNode>
  );
};
