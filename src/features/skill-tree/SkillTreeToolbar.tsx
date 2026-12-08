import type { BoardId, BoardSpec } from '../../schemas/learning.schema';
import { STAGE } from '../../ui/labels';
import { Chip } from '../../ui/primitives';

export type StageFilter = 'ALL' | BoardId;

export interface SkillTreeToolbarProps {
  boards: BoardSpec[];
  selectedStage: StageFilter;
  onSelectStage: (stage: StageFilter) => void;
}

export function SkillTreeToolbar({
  boards,
  selectedStage,
  onSelectStage,
}: SkillTreeToolbarProps) {
  return (
    <div className="chips" role="group" aria-label="Lọc theo chặng">
      <Chip
        pressed={selectedStage === 'ALL'}
        onClick={() => onSelectStage('ALL')}
      >
        Tất cả
      </Chip>
      {boards.map((board) => (
        <Chip
          key={board.id}
          pressed={selectedStage === board.id}
          onClick={() => onSelectStage(board.id)}
        >
          Chặng {STAGE[board.id].n}
        </Chip>
      ))}
    </div>
  );
}
