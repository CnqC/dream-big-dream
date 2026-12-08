import { useState } from 'react';
import { NAV } from '../../ui/labels';
import { Segmented, type SegmentedOption } from '../../ui/primitives';
import { JobsPanel } from './JobsPanel';
import { SkillsPanel } from './SkillsPanel';
import { SourcesPanel } from './SourcesPanel';

export type LibraryTab = 'sources' | 'skills' | 'jobs';

const LIBRARY_OPTIONS: ReadonlyArray<SegmentedOption<LibraryTab>> = [
  { value: 'sources', label: 'Tài liệu' },
  { value: 'skills', label: 'Năng lực' },
  { value: 'jobs', label: 'Xin việc' },
];

export function LibraryView() {
  const [tab, setTab] = useState<LibraryTab>('sources');

  return (
    <main className="page wide stack">
      <div className="weekhead">
        <h1 className="h-lg">{NAV.library}</h1>
        <Segmented
          ariaLabel="Phân mục kho"
          value={tab}
          onChange={setTab}
          options={LIBRARY_OPTIONS}
        />
      </div>

      {tab === 'sources' && <SourcesPanel />}
      {tab === 'skills' && <SkillsPanel />}
      {tab === 'jobs' && <JobsPanel />}
    </main>
  );
}

export default LibraryView;
