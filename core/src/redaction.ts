export interface HashedEvidence {
  algorithm: "sha256";
  value: string;
}

export function isSha256Hex(value: string): boolean {
  return /^[a-f0-9]{64}$/i.test(value);
}
