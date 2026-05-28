export const DraggableNode = ({ type, label, color = 'var(--accent)', glyph = '◆' }) => {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', JSON.stringify({ nodeType }));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      draggable
      onDragStart={e => onDragStart(e, type)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        padding: '5px 10px',
        borderRadius: 7,
        background: `${color}12`,
        border: `1px solid ${color}30`,
        cursor: 'grab',
        fontSize: 11,
        fontWeight: 500,
        color: 'var(--text)',
        transition: 'all 0.15s',
        whiteSpace: 'nowrap',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = `${color}22`;
        e.currentTarget.style.borderColor = `${color}60`;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = `${color}12`;
        e.currentTarget.style.borderColor = `${color}30`;
      }}
    >
      <span style={{ fontSize: 11, color }}>{glyph}</span>
      {label}
    </div>
  );
};
