import type { VercelRequest, VercelResponse } from "@vercel/node";
import { getInterAccessToken } from "./_shared/interClient";
import { autorizado } from "./_shared/interPagamentoClient";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Sem CORS: chamada so servidor-a-servidor pelas edges do Supabase, com x-bridge-secret.
  if (!autorizado(req)) {
    res.status(401).json({ erro: "nao autorizado" });
    return;
  }
  try {
    const token = await getInterAccessToken();
    res.status(200).json({ ok: true, token_gerado: !!token });
  } catch (err) {
    res.status(500).json({ error: String(err instanceof Error ? err.message : err) });
  }
}
