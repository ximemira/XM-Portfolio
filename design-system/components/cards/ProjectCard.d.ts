/**
 * @startingPoint section="Cards" subtitle="Project thumbnail with image, title, subtitle, tags" viewport="700x340"
 */
export interface ProjectCardProps {
  title: string;
  subtitle: string;
  tags?: string[];
  /** CSS background value for the image slot (swap for a real image once available) */
  imageBackground?: string;
  imagePlaceholder?: string;
}
