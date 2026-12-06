'use client';

import { AtomsVisualizer } from './AtomsVisualizer';
import { ThermoVisualizer } from './ThermoVisualizer';
import { WaterBufferVisualizer } from './WaterBufferVisualizer';
import { AminoAcidVisualizer } from './AminoAcidVisualizer';
import { ProteinVisualizer } from './ProteinVisualizer';
import { NucleicVisualizer } from './NucleicVisualizer';
import { CarbsVisualizer } from './CarbsVisualizer';
import { LipidsVisualizer } from './LipidsVisualizer';
import { MetabolismVisualizer } from './MetabolismVisualizer';
import { LabsVisualizer } from './LabsVisualizer';

export function ModuleVisualizerSwitch({ slug }: { slug: string }) {
  switch (slug) {
    case 'atoms-bonds':
      return <AtomsVisualizer />;
    case 'thermodynamics':
      return <ThermoVisualizer />;
    case 'water-ph-buffers':
      return <WaterBufferVisualizer />;
    case 'amino-acids':
      return <AminoAcidVisualizer />;
    case 'protein-structure':
      return <ProteinVisualizer />;
    case 'nucleic-acids':
      return <NucleicVisualizer />;
    case 'carbohydrates':
      return <CarbsVisualizer />;
    case 'lipids':
      return <LipidsVisualizer />;
    case 'metabolism-vitamins':
      return <MetabolismVisualizer />;
    case 'lab-practicals':
      return <LabsVisualizer />;
    default:
      return null;
  }
}
