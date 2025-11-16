import fs from "fs";
import path from "path";

export function imageUrl(folder, filename) {
  if (!filename) {
    return null;
  }

  const filePath = `public/uploads/${folder}/${filename}`;

  const url = `${process.env.API_URI}/${filePath}`;

  return fs.existsSync(path.join(process.cwd(), filePath)) ? url : null;
}
