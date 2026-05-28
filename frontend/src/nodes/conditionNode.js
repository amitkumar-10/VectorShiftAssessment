import { useState } from 'react';
import { BaseNode, NodeField, NodeInput } from './BaseNode';

export const ConditionNode = ({ id, data }) => {
  const [expr, setExpr] = useState(data?.expr || 'input.length > 0');

  return (
    <BaseNode
      type="condition"
      title="Condition"
      inputs={[{ id: `${id}-in`, label: 'value' }]}
      outputs={[
        { id: `${id}-true`, label: 'true', top: 35 },
        { id: `${id}-false`, label: 'false', top: 65 },
      ]}
    >
      <NodeField label="Expression">
        <NodeInput
          type="text"
          value={expr}
          onChange={e => setExpr(e.target.value)}
          placeholder="e.g. input.length > 0"
          style={{ fontFamily: "'Space Mono', monospace", fontSize: 11 }}
        />
      </NodeField>
      <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 4 }}>
        Use <code style={{ color: 'var(--accent3)' }}>input</code> to reference the incoming value
      </div>
    </BaseNode>
  );
};
