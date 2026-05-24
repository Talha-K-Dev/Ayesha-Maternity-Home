import speakeasy from "speakeasy";

export function generateTotpSecret(issuer: string, accountName: string) {
  return speakeasy.generateSecret({
    name: `${issuer}:${accountName}`,
    issuer,
    length: 20,
  });
}

export function verifyTotpCode(secretBase32: string, token: string) {
  const cleaned = token.replace(/\s+/g, "");
  return speakeasy.totp.verify({
    secret: secretBase32,
    encoding: "base32",
    token: cleaned,
    window: 1,
  });
}

