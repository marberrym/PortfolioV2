interface ImpactContext {
  label: string;
  qualifier: string;
  observedOn?: `${number}-${number}` | `${number}-${number}-${number}`;
}

export type ImpactHighlight = ImpactContext &
  (
    | { kind: 'structural-count'; value: number }
    | { kind: 'rollout-coverage'; value: number }
    | { kind: 'qualitative' }
  );

interface CaseStudyImpact {
  route: `work/${string}/`;
  highlights: readonly [ImpactHighlight, ...ImpactHighlight[]];
}

export const engineeringImpact = {
  consentAudit: {
    route: 'work/consent-audit/',
    highlights: [
      {
        kind: 'structural-count',
        value: 6,
        label: 'legacy deletion paths',
        qualifier: 'Consolidated into one audited operation.',
      },
      {
        kind: 'qualitative',
        label: 'Live consent audit coverage',
        qualifier: 'Co-designed and implemented for high-volume write paths.',
      },
    ],
  },
  experimentation: {
    route: 'work/shared-experimentation-infrastructure/',
    highlights: [
      {
        kind: 'structural-count',
        value: 7,
        label: 'product areas',
        qualifier: 'Reached 18 production code call sites.',
      },
      {
        kind: 'qualitative',
        label: 'Cross-team adoption',
        qualifier:
          'Teams adopted the infrastructure independently and with implementation support.',
      },
    ],
  },
  subscriptions: {
    route: 'work/multi-channel-subscription-architecture/',
    highlights: [
      {
        kind: 'structural-count',
        value: 3,
        label: 'channels',
        qualifier:
          'Share one subscription layer and preserve consent semantics.',
      },
      {
        kind: 'qualitative',
        label: 'Architecture reuse',
        qualifier:
          'Later audit work used existing extension points without a significant redesign.',
      },
    ],
  },
  assistedWorkflow: {
    route: 'work/ai-assisted-data-intelligence/',
    highlights: [
      {
        kind: 'rollout-coverage',
        value: 100,
        label: 'of applicable users',
        qualifier: 'Rollout coverage for the assisted workflow.',
      },
      {
        kind: 'qualitative',
        label: 'Sustained adoption',
        qualifier: 'Use of the assisted workflow continued after rollout.',
      },
    ],
  },
} satisfies Record<string, CaseStudyImpact>;

export function getStudyHighlights(slug: string): readonly ImpactHighlight[] {
  return (
    Object.values(engineeringImpact).find(
      (study) => study.route === `work/${slug}/`,
    )?.highlights ?? []
  );
}
