/**
 * agents.js
 * Configuration for all AI agents in the Dream Team.
 * Each agent has a unique identity, color, and role.
 */

const AGENTS = [
  {
    id:       'manager',
    name:     'Manager',
    emoji:    '🎯',
    color:    '#3b82f6',
    cls:      'manager',
    role:     'Orchestrating the team',
    bgColor:  '#1e3a5f',
  },
  {
    id:       'research',
    name:     'Research',
    emoji:    '🔬',
    color:    '#a855f7',
    cls:      'research',
    role:     'Gathering insights',
    bgColor:  '#3b1f5e',
  },
  {
    id:       'writer',
    name:     'Writer',
    emoji:    '✍️',
    color:    '#22c55e',
    cls:      'writer',
    role:     'Crafting the draft',
    bgColor:  '#1a3d2a',
  },
  {
    id:       'critic',
    name:     'Critic',
    emoji:    '🔍',
    color:    '#ef4444',
    cls:      'critic',
    role:     'Quality review',
    bgColor:  '#3d1f1f',
  },
  {
    id:       'final',
    name:     'Final',
    emoji:    '⭐',
    color:    '#f59e0b',
    cls:      'final',
    role:     'Final deliverable',
    bgColor:  '#3d2e0f',
  },
];
