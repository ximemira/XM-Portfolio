/**
 * @startingPoint section="Core" subtitle="Mint / yellow circle icon badges" viewport="700x140"
 */
export interface IconBadgeProps {
  /** Icon image URL (Lucide CDN by convention, e.g. https://unpkg.com/lucide-static/icons/search.svg) */
  icon: string;
  label?: string;
  background?: 'mint' | 'yellow';
  size?: number;
}
