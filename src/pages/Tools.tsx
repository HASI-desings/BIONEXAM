import ResourceDir from './ResourceDir';
import data from '../data/tools.json';
import type { Resource } from '../data/types';

export default function Tools() {
  return (
    <ResourceDir
      kind="tools"
      eyebrow="Resources · Tools"
      title="Essential bioinformatics tools"
      intro="A curated directory of free, trusted tools we use in real research — from sequence search to structure prediction, docking, simulation and visualization."
      items={data.tools as Resource[]}
      path="/resources/tools"
    />
  );
}
