import { Eye, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import Link from "next/link";

import { LeadStatusBadge } from "@/components/leads/lead-status-badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate } from "@/lib/format";
import { getUserName } from "@/lib/mock/workspaces";
import type { Lead } from "@/lib/types";

type LeadActions = {
  onEdit: (lead: Lead) => void;
  onDelete: (lead: Lead) => void;
};

type LeadsTableProps = LeadActions & { leads: Lead[] };

/** Tabela a partir de 1280px; abaixo disso ela não cabe ao lado da sidebar, então vira cartões. */
export function LeadsTable({ leads, onEdit, onDelete }: LeadsTableProps) {
  return (
    <>
      <div className="bg-card hidden rounded-xl border xl:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="pl-4">Nome</TableHead>
              <TableHead>Empresa</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Responsável</TableHead>
              <TableHead>Cadastro</TableHead>
              <TableHead className="w-12 pr-4">
                <span className="sr-only">Ações</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {leads.map((lead) => (
              <TableRow key={lead.id}>
                <TableCell className="pl-4">
                  <Link href={`/leads/${lead.id}`} className="font-medium hover:underline">
                    {lead.name}
                  </Link>
                  <p className="text-muted-foreground text-xs">{lead.email}</p>
                </TableCell>
                <TableCell>
                  {lead.company}
                  <p className="text-muted-foreground text-xs">{lead.jobTitle}</p>
                </TableCell>
                <TableCell>
                  <LeadStatusBadge status={lead.status} />
                </TableCell>
                <TableCell>{getUserName(lead.ownerId)}</TableCell>
                <TableCell className="tabular-nums">{formatDate(lead.createdAt)}</TableCell>
                <TableCell className="pr-4 text-right">
                  <LeadRowMenu lead={lead} onEdit={onEdit} onDelete={onDelete} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <ul className="grid gap-3 sm:grid-cols-2 xl:hidden">
        {leads.map((lead) => (
          <li key={lead.id} className="bg-card space-y-3 rounded-xl border p-4">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <Link href={`/leads/${lead.id}`} className="font-medium hover:underline">
                  {lead.name}
                </Link>
                <p className="text-muted-foreground truncate text-sm">{lead.company}</p>
              </div>
              <LeadRowMenu lead={lead} onEdit={onEdit} onDelete={onDelete} />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <LeadStatusBadge status={lead.status} />
              <span className="text-muted-foreground text-xs">
                {getUserName(lead.ownerId)} · {formatDate(lead.createdAt)}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

function LeadRowMenu({ lead, onEdit, onDelete }: LeadActions & { lead: Lead }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" size="icon" aria-label={`Ações de ${lead.name}`} />}
      >
        <MoreHorizontal aria-hidden="true" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-40">
        <DropdownMenuItem render={<Link href={`/leads/${lead.id}`} />}>
          <Eye aria-hidden="true" />
          Ver detalhes
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onEdit(lead)}>
          <Pencil aria-hidden="true" />
          Editar
        </DropdownMenuItem>
        <DropdownMenuItem variant="destructive" onClick={() => onDelete(lead)}>
          <Trash2 aria-hidden="true" />
          Excluir
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
