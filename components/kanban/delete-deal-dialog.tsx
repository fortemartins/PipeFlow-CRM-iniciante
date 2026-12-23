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
import type { Deal } from "@/lib/types";

type DeleteDealDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  deal?: Deal;
  /** Chamado depois da confirmação, para remover o negócio. */
  onConfirm: (deal: Deal) => void;
};

export function DeleteDealDialog({ open, onOpenChange, deal, onConfirm }: DeleteDealDialogProps) {
  const [deleting, setDeleting] = useState(false);

  async function handleConfirm() {
    if (!deal) return;

    setDeleting(true);
    await simulateRequest();
    setDeleting(false);
    onOpenChange(false);
    onConfirm(deal);
    toast.success("Negócio excluído.");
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
          <DialogTitle>Excluir negócio?</DialogTitle>
          <DialogDescription>
            “{deal?.title}” será removido do pipeline. Essa ação não pode ser desfeita.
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
