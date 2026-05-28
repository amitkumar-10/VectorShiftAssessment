import { BaseNode, NodeField, NodeSelect, NodeBadge } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  return (
    <BaseNode
      type="llm"
      title="LLM"
      inputs={[
        { id: `${id}-system`, label: 'system' },
        { id: `${id}-prompt`, label: 'prompt' },
      ]}
      outputs={[{ id: `${id}-response`, label: 'response' }]}
    >
      <NodeField>
        <NodeBadge type="llm">GPT-4o · 8k context</NodeBadge>
      </NodeField>
      <NodeField label="Model">
        <NodeSelect defaultValue="gpt-4o">
          <option value="gpt-4o">GPT-4o</option>
          <option value="gpt-4-turbo">GPT-4 Turbo</option>
          <option value="claude-3-opus">Claude 3 Opus</option>
          <option value="gemini-pro">Gemini Pro</option>
        </NodeSelect>
      </NodeField>
    </BaseNode>
  );
};
