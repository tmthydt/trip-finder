export interface SearchBoxProps {
  value: string;
  onChange: (value: string) => void;
  /** Visible label text. Default: "Search trips" */
  label?: string;
}

/**
 * Labelled, controlled search input.
 * - A visible <label> tied to the input (htmlFor/id; useId() helps)
 * - type="search"
 * - Controlled: shows `value`, calls `onChange` with the new text
 */
export function SearchBox(props: SearchBoxProps) {
  void props;
  return null;
}
