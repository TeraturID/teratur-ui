export interface PlanTier {
  id: string;
  name: string;
  desc: string;
  monthly: string;
  annual: string;
  features: string[];
  cta: string;
  highlight?: boolean;
}
