import fs from "node:fs";
import path from "node:path";
import Site from "@/components/Site";

/** Reads public/photos at build time, so real photos appear as soon as they are added. */
function findPhotos(): Record<string, string> {
  const dir = path.join(process.cwd(), "public", "photos");
  if (!fs.existsSync(dir)) return {};
  return Object.fromEntries(
    fs.readdirSync(dir)
      .filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f))
      .map((f) => [path.parse(f).name.toLowerCase(), `/photos/${f}`]),
  );
}

export default function Page() {
  return <Site photos={findPhotos()} />;
}
