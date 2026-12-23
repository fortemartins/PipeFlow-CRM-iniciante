"use client";

import { useSyncExternalStore } from "react";

import { todayIsoDate } from "@/lib/format";

const subscribe = () => () => {};

/**
 * Data de hoje no fuso do navegador. No servidor devolve "" para a hidratação não
 * divergir (o servidor pode estar em outro fuso); o cliente atualiza logo em seguida.
 */
export function useToday() {
  return useSyncExternalStore(subscribe, todayIsoDate, () => "");
}
