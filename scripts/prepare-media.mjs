import { constants } from "node:fs";
import { access, copyFile, mkdir, stat } from "node:fs/promises";
import { createRequire } from "node:module";
import { join } from "node:path";
import services from "../src/data/services.json" with { type: "json" };
import equipment from "../src/data/equipment.json" with { type: "json" };
import assignments from "../src/data/assignments.json" with { type: "json" };

const require = createRequire(import.meta.url);
const heroFiles = [
  "hero-loop-desktop.webm",
  "hero-loop-desktop.mp4",
  "hero-loop-mobile.mp4",
  "hero-loop-poster.webp",
  "hero-loop-poster.jpg",
];

async function present(path) {
  return access(path, constants.R_OK).then(
    () => true,
    (error) => {
      if (error.code === "ENOENT") return false;
      throw error;
    },
  );
}

async function prepareHero() {
  const source = "resources/Videos";
  const destination = "public/media/hero";
  const available = await Promise.all(
    heroFiles.map((name) => present(join(source, name))),
  );
  if (!available.every(Boolean)) {
    console.warn(
      "Hero video source set incomplete. Existing published media or the archive image will be used.",
    );
    return;
  }
  await mkdir(destination, { recursive: true });
  await Promise.all(
    heroFiles.map((name) =>
      copyFile(join(source, name), join(destination, name)),
    ),
  );
}

async function preparePhotos() {
  const destination = "public/media/services";
  const photos = [
    ...services.map(({ photo }) => photo),
    ...equipment,
    ...assignments.flatMap(({ photos = [], ...cover }) => [cover, ...photos]),
  ];
  const available = await Promise.all(
    photos.map(({ file }) => present(join("resources/Photos", file))),
  );
  if (!available.every(Boolean))
    console.warn(
      "Some service photo sources are missing. Only available assets will be used.",
    );
  if (!available.some(Boolean)) return;

  const sharp = require(
    require.resolve("sharp", { paths: [require.resolve("next")] }),
  );
  await mkdir(destination, { recursive: true });
  await Promise.all(
    photos
      .filter((_, index) => available[index])
      .map(async ({ file, key }) => {
        const source = join("resources/Photos", file);
        const modified = (await stat(source)).mtimeMs;
        const variants = [
          ["", 1600],
          ["-800", 800],
        ];
        await Promise.all(
          variants.map(async ([suffix, width]) => {
            const target = join(destination, key + suffix + ".webp");
            const current = await stat(target).catch((error) => {
              if (error.code !== "ENOENT") throw error;
            });
            if (current && current.mtimeMs >= modified) return;
            await sharp(source)
              .rotate()
              .resize({ width, withoutEnlargement: true })
              .webp({ quality: 82 })
              .toFile(target);
          }),
        );
      }),
  );
}

await Promise.all([prepareHero(), preparePhotos()]);
