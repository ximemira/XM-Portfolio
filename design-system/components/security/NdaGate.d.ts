/**
 * @startingPoint section="Security" subtitle="Client-side password lock for NDA'd case-study detail" viewport="700x260"
 */
export interface NdaGateProps {
  title?: string;
  description: string;
  /** Placeholder password — swap for a real check before shipping */
  password: string;
  onUnlock?: () => void;
}
