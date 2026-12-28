import { AGENTS, type AgentId } from '../lib/agents';

interface AgentShapeProps {
  id: AgentId;
  className?: string;
  /** Over a light background the white shape turns gold. */
  onLight?: boolean;
}

/** One of the five agents. Same shapes and colours as in the 3D scene. */
export const AgentShape = ({ id, className, onLight }: AgentShapeProps) => {
  const { color, path, stroke } = AGENTS[id];
  const fill = onLight && id === 'interface' ? '#ffc933' : color;

  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill={fill}
      stroke={fill}
      strokeWidth={stroke}
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
};
