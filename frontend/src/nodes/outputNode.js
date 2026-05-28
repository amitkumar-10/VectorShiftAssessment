import { useState } from 'react';
import { BaseNode, NodeField, NodeInput, NodeSelect } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');

  return (
    <BaseNode
      type="output"
      title="Output"
      inputs={[{ id: `${id}-value`, label: 'value' }]}
    >
      <NodeField label="Name">
        <NodeInput type="text" value={currName} onChange={e => setCurrName(e.target.value)} />
      </NodeField>
      <NodeField label="Type">
        <NodeSelect value={outputType} onChange={e => setOutputType(e.target.value)}>
          <option value="Text">Text</option>
          <option value="Image">Image</option>
          <option value="File">File</option>
        </NodeSelect>
      </NodeField>
    </BaseNode>
  );
};
