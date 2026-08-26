/**
 * @startingPoint section="Navigation" subtitle="Numbered, keyboard-navigable case-study stepper" viewport="700x100"
 */
export interface StepperProps {
  steps: string[];
  activeIndex?: number;
  onChange?: (index: number) => void;
}
