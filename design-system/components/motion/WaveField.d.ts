/**
 * @startingPoint section="Motion" subtitle="Signature animated wave field background" viewport="700x300"
 */
export interface WaveFieldProps {
  /** Number of contour lines */
  strandCount?: number;
  /** Sample resolution along each line */
  cols?: number;
  style?: React.CSSProperties;
}
