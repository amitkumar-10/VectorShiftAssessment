import { useState } from 'react';
import { BaseNode, NodeField, NodeInput, NodeSelect } from './BaseNode';

export const ApiNode = ({ id, data }) => {
  const [method, setMethod] = useState(data?.method || 'GET');
  const [url, setUrl] = useState(data?.url || 'https://api.example.com/');

  return (
    <BaseNode
      type="api"
      title="API Call"
      inputs={[
        { id: `${id}-body`, label: 'body' },
        { id: `${id}-headers`, label: 'headers' },
      ]}
      outputs={[
        { id: `${id}-response`, label: 'response' },
        { id: `${id}-status`, label: 'status' },
      ]}
    >
      <NodeField label="Method">
        <NodeSelect value={method} onChange={e => setMethod(e.target.value)}>
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
          <option value="PATCH">PATCH</option>
        </NodeSelect>
      </NodeField>
      <NodeField label="URL">
        <NodeInput
          type="text"
          value={url}
          onChange={e => setUrl(e.target.value)}
          placeholder="https://..."
        />
      </NodeField>
    </BaseNode>
  );
};
