"use client";

// Static (GitHub Pages) site only: the /bench flow without a server. The age pass (the date of
// birth) lives in sessionStorage, so closing the tab brings the age gate back.
import { useEffect, useState } from "react";
import { storedDob } from "@/lib/client/api";
import { cleanSource, cleanTag } from "@/lib/source";
import { AgeGate } from "./AgeGate";
import { BenchForm } from "./BenchForm";


export function DemoBench() {
  const [passed, setPassed] = useState<boolean | null>(null);

  useEffect(() => {
    setPassed(storedDob() !== null);
  }, []);

  if (passed === null) return null; // avoid flashing the age gate before storage is read
  if (!passed) {
    return (
      <AgeGate
        onPassed={() => setPassed(true)}
      />
    );
  }
  // ?src= and ?box= on the QR link say where the guest came from (e.g. ?src=wrap&box=window-1).
  const params = new URLSearchParams(window.location.search);
  return <BenchForm src={cleanSource(params.get("src"))} box={cleanTag(params.get("box"))} />;
}
