import bcrypt from "bcryptjs";

export async function hashPassword(pw) {
  return bcrypt.hash(pw, 10);
}
export async function comparePassword(pw, hash) {
  return bcrypt.compare(pw, hash);
}

export const jsonEncode = (o) => JSON.stringify(o ?? {});
export const jsonDecode = (s) => {
  try {
    return JSON.parse(s || "{}");
  } catch {
    return {};
  }
};
