import Link from "next/link";

/** Marca: quadrado chartreuse com a inicial em Syne + nome (sem ícone elaborado). */
export function Brand() {
  return (
    <Link href="/" className="font-heading flex items-center gap-2.5 tracking-tight">
      <span
        aria-hidden="true"
        className="bg-primary text-primary-foreground flex size-8 items-center justify-center rounded-[6px] text-lg font-extrabold"
      >
        C
      </span>
      <span className="text-lg">
        <span className="font-semibold">CRM</span>{" "}
        <span className="text-muted-foreground font-normal">Iniciante</span>
      </span>
    </Link>
  );
}
