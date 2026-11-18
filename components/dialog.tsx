"use client";

import { useId, useRef, type MouseEvent, type ReactNode } from "react";
import { Button } from "./button";

export type DialogResult = "confirm" | "cancel" | "dismiss";

type DialogProps = {
  trigger: string;
  title: string;
  children: ReactNode;
  confirmLabel: string;
  cancelLabel: string;
  onClose?: (result: DialogResult) => void;
};

// ponytail: native <dialog> supplies the focus trap, Escape and focus return, so none of it is hand-written.
export function Dialog({ trigger, title, children, confirmLabel, cancelLabel, onClose }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();

  function open() {
    // Escape keeps the previous returnValue, so clear it or a dismissal reads as the last result
    ref.current!.returnValue = "";
    ref.current!.showModal();
  }

  function closeOnScrim(e: MouseEvent<HTMLDialogElement>) {
    const dialog = ref.current!;
    if (e.target !== dialog) return;
    // The scrim and the panel's own padding both target the dialog, so compare against the panel box
    const box = dialog.getBoundingClientRect();
    const inside = e.clientX >= box.left && e.clientX <= box.right && e.clientY >= box.top && e.clientY <= box.bottom;
    if (!inside) dialog.close();
  }

  return (
    <>
      <Button type="button" onClick={open}>{trigger}</Button>
      <dialog
        ref={ref}
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-body`}
        className="ds-dialog m-auto max-h-[calc(100dvh-32px)] max-w-[calc(100vw-32px)] shadow-(--shadow-raised) backdrop:bg-(--c-scrim)"
        onClick={closeOnScrim}
        onClose={(e) => onClose?.((e.currentTarget.returnValue || "dismiss") as DialogResult)}
      >
        <form method="dialog">
          <h2 id={`${id}-title`} className="ds-dialog-title pr-10">{title}</h2>
          <div id={`${id}-body`} className="ds-dialog-body mt-2">{children}</div>
          <div className="mt-6 flex flex-wrap justify-end gap-2">
            <Button variant="secondary" value="cancel">{cancelLabel}</Button>
            <Button value="confirm">{confirmLabel}</Button>
          </div>
          <button value="dismiss" aria-label="Close" className="ds-dialog-close absolute top-4 right-4 cursor-pointer">×</button>
        </form>
      </dialog>
    </>
  );
}
