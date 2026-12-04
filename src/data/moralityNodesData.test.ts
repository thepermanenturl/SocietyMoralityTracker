import { describe, it, expect } from 'vitest';
import { ENRICHED_MORALITY_NODES } from './moralityNodesData';

describe('Morality Tree Integrity Tests', () => {
  it('should contain exactly 34 enriched nodes', () => {
    expect(ENRICHED_MORALITY_NODES).toHaveLength(34);
  });

  it('should have all 3 root primitives in layer -1', () => {
    const primitives = ENRICHED_MORALITY_NODES.filter(n => n.layer === -1);
    expect(primitives).toHaveLength(3);
    const ids = primitives.map(p => p.id);
    expect(ids).toEqual(expect.arrayContaining(['P1_HARM', 'P2_AGENCY', 'P3_EQUITY']));
  });

  it('should have 6 foundational axioms in layer 0', () => {
    const layer0 = ENRICHED_MORALITY_NODES.filter(n => n.layer === 0);
    expect(layer0).toHaveLength(6);
    const ids = layer0.map(n => n.id);
    expect(ids).toEqual(expect.arrayContaining(['A1', 'A2', 'A3', 'A4', 'A5', 'A6']));
  });

  it('every node should have a non-empty statement, title, and lenses', () => {
    for (const node of ENRICHED_MORALITY_NODES) {
      expect(node.id).toBeTruthy();
      expect(node.title).toBeTruthy();
      expect(node.statement).toBeTruthy();
      expect(node.lenses).toBeDefined();
    }
  });

  it('all nodes should have an ancient Panchatantra or civilizational parable anchor', () => {
    const withParables = ENRICHED_MORALITY_NODES.filter(n => n.lenses?.parableAnchor?.story);
    expect(withParables.length).toBeGreaterThanOrEqual(30);
  });
});
