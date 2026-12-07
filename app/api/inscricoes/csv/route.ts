import { connection } from "next/server";
import { diaBrasilia, lerInscricoes, paraCsv } from "@/lib/inscricoes";

// Baixa a planilha de inscritos em CSV (protegida por senha no proxy.ts).
export async function GET() {
  await connection();
  const lista = await lerInscricoes();
  return new Response(paraCsv(lista), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="inscritos-gnosis-${diaBrasilia(new Date())}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
