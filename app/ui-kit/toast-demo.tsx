"use client";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";

export function ToastDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" onClick={() => toast.success("Lead cadastrado com sucesso")}>
        Sucesso
      </Button>
      <Button variant="outline" onClick={() => toast.error("Não foi possível salvar o negócio")}>
        Erro
      </Button>
      <Button variant="outline" onClick={() => toast.info("Convite reenviado")}>
        Info
      </Button>
    </div>
  );
}
