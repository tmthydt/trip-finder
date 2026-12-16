import { useId } from 'react';
import './SearchBox.css';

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
export function SearchBox({ value, onChange, label = 'Search trips' }: SearchBoxProps) {
  // useId gives a stable, unique id per instance, so the label/input pair
  // stays linked even if two SearchBoxes are on one page.
  const inputId = useId();

  return (
    <div className="search-box">
      <label htmlFor={inputId} className="search-box__label">
        {label}
      </label>
      <input
        id={inputId}
        className="search-box__input"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
