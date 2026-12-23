/** Formata uma data ISO (AAAA-MM-DD) como DD/MM/AAAA, sem conversão de fuso. */
export function formatDate(isoDate: string) {
  const [year, month, day] = isoDate.split("-");
  return `${day}/${month}/${year}`;
}

/** Data de hoje, no fuso do navegador, em formato ISO (AAAA-MM-DD). */
export function todayIsoDate() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

/** Iniciais das duas primeiras palavras do nome ("Ana Souza" vira "AS"). */
export function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

/** Minúsculas e sem acentos, para a busca encontrar "Fábio" ao digitar "fabio". */
export function normalizeText(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}
