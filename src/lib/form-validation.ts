import { z } from "zod";

/**
 * Személynév a nyilvános űrlapokon (biztonsági audit H-2, 2026. december 15.). A név a kiküldött levelekbe kerül
 * („Kedves Anna!”), ezért csak betű, szóköz, kötőjel, aposztróf és szó végi pont lehet benne (például „dr.”):
 * webcím, számjegy, kettőspont, perjel vagy @ nem, így az űrlap nem használható hirdetés vagy adathalász link
 * küldésére idegen címekre.
 */
const NAME_RE = /^[\p{L}\p{M}](?:[\p{L}\p{M} '’-]|\.(?=\s|$))*$/u;

export const personName = (max = 60) =>
  z
    .string()
    .trim()
    .min(1)
    .max(max)
    .transform((s) => s.replace(/\s+/g, " "))
    .refine((s) => NAME_RE.test(s));
