import { type ReactNode, useState } from "ardo/react";
import { monoGhostButton, MonoModal } from "ferramenta-family/monografie";

import "./evidence-dialog.css";

type EvidenceDialogProps = {
  /** The button that opens the dialog. */
  action: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
};

/** Full evidence one click away. It stays mounted, so the static page contains it. */
export function EvidenceDialog({ action, title, subtitle, children }: EvidenceDialogProps) {
  const [open, setOpen] = useState(false);
  return (
    <div className="fr-dialog">
      <button
        type="button"
        className={monoGhostButton}
        onClick={() => {
          setOpen(true);
        }}
      >
        {action}
      </button>
      <MonoModal
        open={open}
        title={title}
        subtitle={subtitle}
        onClose={() => {
          setOpen(false);
        }}
      >
        {children}
      </MonoModal>
    </div>
  );
}
