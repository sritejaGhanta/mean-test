import multer from "multer";
import path from "path";
import fs from "fs";

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

// Generic disk storage factory
function disk(destinationFolder) {
  ensureDir(destinationFolder);
  return multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, destinationFolder),
    filename: (_req, file, cb) => {
      // keep a unique but readable name; this filename is saved in DB exactly
      const safe = file.originalname
        .replace(/\s+/g, "_")
        .replace(/[^a-zA-Z0-9._-]/g, "");
      const unique = `${Date.now()}_${safe}`;
      cb(null, unique);
    },
  });
}

export const uploadProductImage = multer({
  storage: disk(path.join("public", "uploads", "products")),
  fileFilter: (_req, file, cb) => {
    const ok = /image\/(png|jpe?g|webp|gif)/.test(file.mimetype);
    cb(ok ? null : new Error("Only image files are allowed"), ok);
  },
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
});

export const uploadProfileImage = multer({
  storage: disk(path.join("public", "uploads", "profiles")),
  fileFilter: (_req, file, cb) => {
    const ok = /image\/(png|jpe?g|webp|gif)/.test(file.mimetype);
    cb(ok ? null : new Error("Only image files are allowed"), ok);
  },
  limits: { fileSize: 5 * 1024 * 1024 },
});
