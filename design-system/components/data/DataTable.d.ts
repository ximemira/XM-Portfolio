/**
 * @startingPoint section="Data" subtitle="Semantic comparison table (e.g. heuristic scoring)" viewport="700x220"
 */
export interface DataTableProps {
  headers: string[];
  /** Each row is an array of cell strings, same length as headers */
  rows: string[][];
}
