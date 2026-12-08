import Dexie, { type Table } from 'dexie';
import {
  LearningStateSnapshotSchema,
  type LearningStateSnapshot,
} from '../schemas/learning.schema';

export const PRIMARY_SNAPSHOT_ID = 'primary';

export interface StoredSnapshotRow {
  id: string;
  payload: LearningStateSnapshot;
  savedAt: string;
}

export class DreamBigDreamDB extends Dexie {
  public snapshots!: Table<StoredSnapshotRow, string>;

  public constructor(dbName = 'DreamBigDreamDB') {
    super(dbName);
    this.version(1).stores({
      snapshots: 'id, savedAt',
    });
  }
}

export const learningDb = new DreamBigDreamDB();

export function createDefaultSnapshot(
  updatedAt = '1970-01-01T00:00:00.000Z',
): LearningStateSnapshot {
  return {
    schemaVersion: 1,
    updatedAt,
    currentWeek: 1,
    weeklyBudgetMode: 'optimal_15_18',
    resumeBreadcrumb:
      'Ngày 1 (Tuần 01): Cài đặt uv + Python 3.12, khởi tạo repo personal-workforce, tắt AI Autocomplete trong VS Code và đọc Source #1 về Python Data Structures.',
    activeBlockerNote: '',
    taskProgress: {},
    sourceProgress: {},
    weekReflections: {},
    competencyOverrides: {},
    readinessChecks: {},
    parkedIdeas: [
      {
        id: 'idea-seed-01',
        title: 'OpenAI Agents SDK & PydanticAI (đối chiếu kiến trúc với LangGraph)',
        category: 'tech_tool',
        unlockGate: 'Cuối Board 04 (Tuần 18 — đọc đối chiếu 2 giờ, không đổi stack giữa chừng)',
        note: 'Giữ nguyên trục chính Pure Python Loop -> LangGraph v1.2 để nắm chắc StateGraph & Checkpointer.',
        createdAt: '2026-12-08T06:50:00.000Z',
      },
      {
        id: 'idea-seed-02',
        title: 'UnityDevMCPServer — Đọc cấu trúc Unity Project & phân tích C# MonoBehaviour',
        category: 'feature_idea',
        unlockGate: 'Sau Gate M4 (Board 04 v0.4 hoàn tất & chỉ dùng quỹ giờ P2)',
        note: 'Dự án phụ PART 6.2 — tuyệt đối không mở trước Tuần 18 để bảo vệ mục tiêu Personal Workforce.',
        createdAt: '2026-12-08T06:50:00.000Z',
      },
    ],
    customSources: [],
  };
}

export async function loadLocalSnapshot(
  db: DreamBigDreamDB = learningDb,
): Promise<LearningStateSnapshot | null> {
  try {
    const row = await db.snapshots.get(PRIMARY_SNAPSHOT_ID);
    if (!row) {
      return null;
    }
    const parsed = LearningStateSnapshotSchema.safeParse(row.payload);
    if (!parsed.success) {
      return null;
    }
    return parsed.data;
  } catch {
    return null;
  }
}

export async function saveLocalSnapshot(
  snapshot: LearningStateSnapshot,
  db: DreamBigDreamDB = learningDb,
): Promise<void> {
  const validated = LearningStateSnapshotSchema.parse(snapshot);
  await db.snapshots.put({
    id: PRIMARY_SNAPSHOT_ID,
    payload: validated,
    savedAt: new Date().toISOString(),
  });
}
