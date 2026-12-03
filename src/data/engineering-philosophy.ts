type PrincipleIcon =
  'scale' | 'quality' | 'ai' | 'people' | 'outcomes' | 'growth';

interface EngineeringPrinciple {
  title: string;
  description: string;
  icon: PrincipleIcon;
}

export const engineeringPrinciples = [
  {
    title: 'Build for scale',
    description:
      'Design for the needs we can see today and leave room for the system to grow.',
    icon: 'scale',
  },
  {
    title: 'Engineering excellence',
    description:
      'Make systems easier to maintain and operate through thoughtful architecture, testing, and staged releases.',
    icon: 'quality',
  },
  {
    title: 'AI-augmented engineering',
    description:
      'Use AI tools to explore ideas and speed up routine work. Engineers remain accountable for decisions and what ships.',
    icon: 'ai',
  },
  {
    title: 'People-first leadership',
    description:
      'Give engineers room to own decisions and share enough context for teammates to build on their work.',
    icon: 'people',
  },
  {
    title: 'Business-driven decisions',
    description:
      'Start with the outcome the business or user needs, then decide where engineering time will help most.',
    icon: 'outcomes',
  },
  {
    title: 'Continuous growth',
    description:
      'Stay curious, invite feedback, and revisit assumptions when new evidence changes the picture.',
    icon: 'growth',
  },
] as const satisfies readonly EngineeringPrinciple[];
