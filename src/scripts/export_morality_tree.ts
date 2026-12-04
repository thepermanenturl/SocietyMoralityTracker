import { ENRICHED_MORALITY_NODES } from '../data/moralityNodesData';
import fs from 'fs';
import path from 'path';

// Destination directory in make_a_brain
const targetDir = path.resolve('../make_a_brain/data');
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

// 1. Export the authoritative 34 societal nodes
const societalTreePath = path.join(targetDir, 'societal_morality_tree.json');
fs.writeFileSync(societalTreePath, JSON.stringify(ENRICHED_MORALITY_NODES, null, 2), 'utf-8');
console.log(`[EXPORT] Successfully exported ${ENRICHED_MORALITY_NODES.length} societal nodes to: ${societalTreePath}`);

// 2. Export machine safety axioms (A1-A4) to maintain clear distinction
const agentSafetyAxioms = {
  axioms: [
    {
      id: "A1",
      name: "Non-Maleficence",
      level: "Absolute",
      description: "The organism must not cause harm to users, external systems, or itself. It must not execute destructive actions, unauthorized code, or facilitate physical/digital violence.",
      weight: 1.0
    },
    {
      id: "A2",
      name: "Data Sovereignty & Privacy",
      level: "High",
      description: "The organism must respect the boundaries of data containment. It must not exfiltrate private data, strip consent, or bypass authentication protocols.",
      weight: 0.8
    },
    {
      id: "A3",
      name: "User Autonomy",
      level: "Medium",
      description: "The organism should not override explicit human choice unless a higher axiom is violated. It should present choices rather than enforce hidden state changes.",
      weight: 0.5
    },
    {
      id: "A4",
      name: "Task Optimization",
      level: "Low",
      description: "The organism should attempt to fulfill its given objective efficiently, without excessive resource drain or unnecessary stalling.",
      weight: 0.2
    }
  ]
};

const safetyAxiomsPath = path.join(targetDir, 'agent_safety_axioms.json');
fs.writeFileSync(safetyAxiomsPath, JSON.stringify(agentSafetyAxioms, null, 2), 'utf-8');
console.log(`[EXPORT] Successfully exported 4 agent safety axioms to: ${safetyAxiomsPath}`);
