/**
 * Reconhecimento do tipo de arquivo. A extensão basta quando existe; sem ela (nomes como
 * "Extrato 01.11 a 30.11"), o início do conteúdo decide.
 */
const SIGNATURES: Record<string, RegExp> = {
  '.pdf': /%PDF-/,
  '.ofx': /OFXHEADER|<OFX[\s>]/i,
};

export async function matchesType(file: File, extensions: string[]): Promise<boolean> {
  const name = file.name.toLowerCase();
  if (extensions.some((ext) => name.endsWith(ext))) return true;
  try {
    const head = new TextDecoder('windows-1252').decode(await file.slice(0, 1024).arrayBuffer());
    return extensions.some((ext) => SIGNATURES[ext]?.test(head));
  } catch {
    return false; // ex.: pasta arrastada
  }
}
