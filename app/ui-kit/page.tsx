import type { Metadata } from "next";
import { Inbox, Plus } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { ToastDemo } from "./toast-demo";

export const metadata: Metadata = {
  title: "UI Kit",
};

const stages = [
  { name: "Novo Lead", color: "bg-stage-1" },
  { name: "Contato Realizado", color: "bg-stage-2" },
  { name: "Proposta Enviada", color: "bg-stage-3" },
  { name: "Negociação", color: "bg-stage-4" },
  { name: "Fechado Ganho", color: "bg-stage-5" },
  { name: "Fechado Perdido", color: "bg-stage-6" },
];

const leads = [
  { name: "Mariana Costa", company: "Studio Aurora", status: "Novo Lead" },
  { name: "Carlos Mendes", company: "Mendes & Filhos", status: "Negociação" },
  { name: "Juliana Prado", company: "Prado Consultoria", status: "Fechado Ganho" },
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold">{title}</h2>
      {children}
    </section>
  );
}

export default function UiKitPage() {
  return (
    <main className="mx-auto w-full max-w-5xl space-y-10 px-6 py-10">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">UI Kit — CRM Iniciante</h1>
        <p className="text-muted-foreground text-sm">
          Página de conferência dos tokens de tema e dos componentes base. Uso interno de
          desenvolvimento.
        </p>
      </header>

      <Section title="Cores">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            ["Primary", "bg-primary text-primary-foreground"],
            ["Secondary", "bg-secondary text-secondary-foreground"],
            ["Accent", "bg-accent text-accent-foreground"],
            ["Muted", "bg-muted text-muted-foreground"],
            ["Success", "bg-success text-success-foreground"],
            ["Warning", "bg-warning text-warning-foreground"],
            ["Info", "bg-info text-info-foreground"],
            ["Destructive", "bg-destructive text-white"],
          ].map(([name, cls]) => (
            <div key={name} className={`rounded-lg px-3 py-4 text-sm font-medium ${cls}`}>
              {name}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {stages.map((s) => (
            <span
              key={s.name}
              className="flex items-center gap-2 rounded-full border px-3 py-1 text-xs"
            >
              <span className={`size-2.5 rounded-full ${s.color}`} />
              {s.name}
            </span>
          ))}
        </div>
      </Section>

      <Section title="Botões e badges">
        <div className="flex flex-wrap items-center gap-2">
          <Button>Primário</Button>
          <Button variant="secondary">Secundário</Button>
          <Button variant="outline">Contorno</Button>
          <Button variant="ghost">Fantasma</Button>
          <Button variant="destructive">Excluir</Button>
          <Button size="sm">
            <Plus data-icon="inline-start" /> Novo lead
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge>Padrão</Badge>
          <Badge variant="secondary">Secundário</Badge>
          <Badge variant="outline">Contorno</Badge>
          <Badge variant="destructive">Perdido</Badge>
        </div>
      </Section>

      <Section title="Formulário">
        <div className="grid max-w-xl gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="nome">Nome</Label>
            <Input id="nome" placeholder="Nome do lead" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">E-mail</Label>
            <Input id="email" type="email" placeholder="nome@empresa.com" />
          </div>
          <div className="space-y-2">
            <Label>Status</Label>
            <Select defaultValue="Novo Lead">
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {stages.map((s) => (
                  <SelectItem key={s.name} value={s.name}>
                    {s.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </Section>

      <Section title="Card, tabela e abas">
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Valor total do pipeline</CardTitle>
              <CardDescription>Exemplo de card de métrica</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold">R$ 48.500</p>
            </CardContent>
          </Card>
          <Tabs defaultValue="leads">
            <TabsList>
              <TabsTrigger value="leads">Leads</TabsTrigger>
              <TabsTrigger value="negocios">Negócios</TabsTrigger>
            </TabsList>
            <TabsContent value="leads" className="text-muted-foreground pt-2 text-sm">
              Conteúdo da aba Leads.
            </TabsContent>
            <TabsContent value="negocios" className="text-muted-foreground pt-2 text-sm">
              Conteúdo da aba Negócios.
            </TabsContent>
          </Tabs>
        </div>
        <div className="bg-card rounded-xl border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Lead</TableHead>
                <TableHead>Empresa</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leads.map((l) => (
                <TableRow key={l.name}>
                  <TableCell className="flex items-center gap-2 font-medium">
                    <Avatar size="sm">
                      <AvatarFallback>{l.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    {l.name}
                  </TableCell>
                  <TableCell>{l.company}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{l.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Section>

      <Section title="Overlays">
        <div className="flex flex-wrap gap-2">
          <Dialog>
            <DialogTrigger render={<Button variant="outline" />}>Abrir modal</DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Novo negócio</DialogTitle>
                <DialogDescription>Exemplo de modal para criação e edição.</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button>Salvar</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Sheet>
            <SheetTrigger render={<Button variant="outline" />}>Abrir painel lateral</SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
                <SheetDescription>
                  Exemplo de painel, útil para a sidebar no mobile.
                </SheetDescription>
              </SheetHeader>
            </SheetContent>
          </Sheet>

          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" />}>
              Menu suspenso
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>Editar</DropdownMenuItem>
              <DropdownMenuItem>Duplicar</DropdownMenuItem>
              <DropdownMenuItem>Excluir</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <ToastDemo />
      </Section>

      <Section title="Estado vazio">
        <EmptyState
          icon={Inbox}
          title="Você ainda não tem leads"
          description="Cadastre o primeiro lead para começar a montar o seu pipeline de vendas."
          action={
            <Button>
              <Plus data-icon="inline-start" /> Cadastrar lead
            </Button>
          }
        />
      </Section>
    </main>
  );
}
