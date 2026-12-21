"use client";

import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { LoadingButton } from "@/components/ui/loading-button";
import { simulateRequest } from "@/lib/mock/request";
import type { Lead } from "@/lib/types";

type DeleteLeadDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lead?: Lead;
  /** Chamado depois da confirmação, para remover o lead. */
  onConfirm: (lead: Lead) => void;
};

export function DeleteLeadDialog({ open, onOpenChange, lead, onConfirm }: DeleteLeadDialogProps) {
  const [deleting, setDeleting] = useState(false);

  async function handleConfirm() {
    if (!lead) return;

    setDeleting(true);
    await simulateRequest();
    setDeleting(false);
    onOpenChange(false);
    onConfirm(lead);
    toast.success("Lead excluído.");
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!deleting) onOpenChange(next);
      }}
    >
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Excluir lead?</DialogTitle>
          <DialogDescription>
            {lead?.name} será removido da lista. Essa ação não pode ser desfeita.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" disabled={deleting} onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <LoadingButton
            variant="destructive"
            loading={deleting}
            loadingText="Excluindo…"
            onClick={handleConfirm}
          >
            Excluir
          </LoadingButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
