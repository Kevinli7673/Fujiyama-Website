import { ViewTransition } from "react";

// A template remounts on every page change, which plays the page transition.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      {children}
    </ViewTransition>
  );
}
