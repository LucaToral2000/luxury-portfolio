/**
 * Codifica el email para que no aparezca en texto plano en el HTML (los bots que recolectan
 * direcciones para spam leen el HTML). Se decodifica en el navegador en components/EmailLink.tsx.
 */
export function encodeEmail(email: string) {
  return Buffer.from([...email].reverse().join(""), "utf8").toString("base64");
}
