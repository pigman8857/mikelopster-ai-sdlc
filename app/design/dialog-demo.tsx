"use client";

import { useState } from "react";
import { Dialog, type DialogResult } from "@/components/dialog";

export function DialogDemo() {
  const [result, setResult] = useState<DialogResult>();

  return (
    <div className="mb-4 flex flex-wrap items-center gap-4 rounded-sm bg-(--c-band) p-6">
      <Dialog
        trigger="Open Dialog"
        title="Remove this item?"
        confirmLabel="Remove Item"
        cancelLabel="Keep Item"
        onClose={setResult}
      >
        British Beef Mince will be removed from your cart. You can add it again at any time.
      </Dialog>
      <p role="status" className="text-xs text-(--c-ink-soft)">Last result: {result ?? "none"}</p>
    </div>
  );
}
