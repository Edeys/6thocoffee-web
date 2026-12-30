"use client";

import type { KeyboardEvent, ReactNode } from "react";

interface ChapterTabsProps {
  id: string;
  label: string;
  tabs: string[];
  selected: number;
  onSelect: (index: number) => void;
  children: ReactNode;
}

export default function ChapterTabs({ id, label, tabs, selected, onSelect, children }: ChapterTabsProps) {
  function selectByKey(event: KeyboardEvent<HTMLButtonElement>) {
    let next = selected;
    switch (event.key) {
      case "ArrowLeft": next = (selected + tabs.length - 1) % tabs.length; break;
      case "ArrowRight": next = (selected + 1) % tabs.length; break;
      case "Home": next = 0; break;
      case "End": next = tabs.length - 1; break;
      default: return;
    }
    event.preventDefault();
    onSelect(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  }

  return (
    <>
      <div className="chapter-tabs" role="tablist" aria-label={label}>
        {tabs.map((tab, index) => (
          <button
            type="button"
            key={index}
            id={`${id}-tab-${index}`}
            role="tab"
            aria-controls={id}
            aria-selected={selected === index}
            tabIndex={selected === index ? 0 : -1}
            onKeyDown={selectByKey}
            onClick={() => onSelect(index)}
          >
            {tab}
          </button>
        ))}
      </div>
      <div id={id} role="tabpanel" aria-labelledby={`${id}-tab-${selected}`} tabIndex={0}>
        {children}
      </div>
    </>
  );
}
