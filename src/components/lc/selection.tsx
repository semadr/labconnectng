import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

interface SelectionState {
  rvaasPackage: string;
  setRvaasPackage: (id: string) => void;
}

const SelectionContext = createContext<SelectionState | null>(null);

/** Page-level state shared by the pricing grid and the final CTA. In Elementor this becomes a tiny vanilla JS store on window. */
export function SelectionProvider({ children }: { children: ReactNode }) {
  const [rvaasPackage, setRvaasPackage] = useState("two-papers");
  const value = useMemo(() => ({ rvaasPackage, setRvaasPackage }), [rvaasPackage]);
  return <SelectionContext.Provider value={value}>{children}</SelectionContext.Provider>;
}

export function useSelection() {
  const ctx = useContext(SelectionContext);
  if (!ctx) throw new Error("useSelection must be used inside <SelectionProvider>");
  return ctx;
}
