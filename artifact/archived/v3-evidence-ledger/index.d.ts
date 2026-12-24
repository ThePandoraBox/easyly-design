/** Easyly v3. Components are CSS classes (bundle.css); these builders return plain DOM elements and need no framework. */
export type TruthState = "verified" | "proposed" | "simulation" | "unverified" | "refused";

/** A truth label. The word is always present; an unknown state falls back to "Not verified". */
export interface TruthLabelProps { state: TruthState; label?: string }

/** A button. `signal` is the one lime action per view (Confirm or the page's single call to action). */
export interface ButtonProps { label: string; variant?: "primary" | "signal" | "danger" | "quiet"; size?: "sm"; href?: string; disabled?: boolean; onClick?: (e: MouseEvent) => void }

/** Where something was read from. */
export interface SourceProps { name: string; detail?: string; href?: string }

/** A number, or "Not measured" when `value` is empty. Never pass a placeholder. */
export interface MetricProps { label: string; value?: string | number | null; state?: TruthState; note?: string }

/** An agent proposal awaiting a human yes. Lists its sources, or says it has none. */
export interface ProposalProps {
  action: string; run?: string; at?: string;
  sources?: SourceProps[]; changes?: { field: string; value: string }[];
  confirmLabel?: string; onConfirm?: () => void; onEdit?: () => void; onReject?: () => void;
}

declare global {
  interface Window {
    Easyly: {
      version: string;
      states: Record<TruthState, string>;
      classes: Record<string, string[]>;
      TruthLabel(p: TruthLabelProps): HTMLSpanElement;
      Button(p: ButtonProps): HTMLButtonElement | HTMLAnchorElement;
      Source(p: SourceProps): HTMLSpanElement | HTMLAnchorElement;
      Metric(p: MetricProps): HTMLDivElement;
      Proposal(p: ProposalProps): HTMLElement;
    };
  }
}
