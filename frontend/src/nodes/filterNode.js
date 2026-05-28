import { useState } from 'react';
import { BaseNode, NodeField, NodeInput, NodeSelect } from './BaseNode';

export const FilterNode = ({ id, data }) => {
  const [field, setField] = useState(data?.field || '');
  const [op, setOp] = useState(data?.op || 'contains');
  const [value, setValue] = useState(data?.value || '');

  return (
    <BaseNode
      type="filter"
      title="Filter"
      inputs={[{ id: `${id}-in`, label: 'data' }]}
      outputs={[
        { id: `${id}-pass`, label: 'pass', top: 35 },
        { id: `${id}-fail`, label: 'fail', top: 65 },
      ]}
    >
      <NodeField label="Field">
        <NodeInput type="text" value={field} onChange={e => setField(e.target.value)} placeholder="field name" />
      </NodeField>
      <NodeField label="Condition">
        <NodeSelect value={op} onChange={e => setOp(e.target.value)}>
          <option value="contains">contains</option>
          <option value="equals">equals</option>
          <option value="starts_with">starts with</option>
          <option value="ends_with">ends with</option>
          <option value="gt">greater than</option>
          <option value="lt">less than</option>
        </NodeSelect>
      </NodeField>
      <NodeField label="Value">
        <NodeInput type="text" value={value} onChange={e => setValue(e.target.value)} placeholder="compare value" />
      </NodeField>
    </BaseNode>
  );
};
