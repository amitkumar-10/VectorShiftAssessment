import { useState } from 'react';
import { BaseNode, NodeField, NodeSelect } from './BaseNode';

export const MergeNode = ({ id, data }) => {
  const [strategy, setStrategy] = useState(data?.strategy || 'concat');

  return (
    <BaseNode
      type="merge"
      title="Merge"
      inputs={[
        { id: `${id}-a`, label: 'A', top: 35 },
        { id: `${id}-b`, label: 'B', top: 65 },
      ]}
      outputs={[{ id: `${id}-out`, label: 'merged' }]}
    >
      <NodeField label="Strategy">
        <NodeSelect value={strategy} onChange={e => setStrategy(e.target.value)}>
          <option value="concat">Concatenate</option>
          <option value="json">JSON Array</option>
          <option value="zip">Zip Together</option>
          <option value="first">First Non-Empty</option>
        </NodeSelect>
      </NodeField>
    </BaseNode>
  );
};
