import "server-only";
import { signCode, verifyCode } from "@/lib/signed-code";

/**
 * A teljes gyakorlásterv linkje aláírt: a válaszkódhoz tartozó aláírást csak a szerver tudja előállítani,
 * így a teljes terv csak az e-mailben kapott linkkel nyílik meg. Nincs hozzá adatbázis.
 */
export const signPlanCode = (code: string) => signCode("asana-plan", code);
export const verifyPlanCode = (code: string, sig: string) => verifyCode("asana-plan", code, sig);
