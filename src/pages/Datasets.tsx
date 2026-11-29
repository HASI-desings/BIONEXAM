import ResourceDir from './ResourceDir';
import data from '../data/datasets.json';
import type { Resource } from '../data/types';

export default function Datasets() {
  return (
    <ResourceDir
      kind="datasets"
      eyebrow="Resources · Datasets"
      title="Public datasets & repositories"
      intro="Where to find quality public data for your project — sequences, expression, structures, chemistry and pathways, all from established repositories."
      items={data.datasets as Resource[]}
      path="/resources/datasets"
    />
  );
}
