const path = require("path");
const fs = require("fs");
const sharp = require("sharp");

const root = path.resolve(__dirname, "..");
const sourceDir = path.join(root, "AIGC视觉创作", "角色概念设计");
const outputDir = path.join(sourceDir, "web-assets");

fs.mkdirSync(outputDir, { recursive: true });

const shared = [
  { name: "hero", left: 0, top: 0, width: 3584, height: 1530, maxWidth: 1800 },
  { name: "profile", left: 0, top: 1560, width: 980, height: 1425, maxWidth: 780 },
  { name: "turnaround", left: 1800, top: 1560, width: 1784, height: 1425, maxWidth: 1340 },
  { name: "state-01", left: 0, top: 4185, width: 1192, height: 1490, maxWidth: 820 },
  { name: "state-02", left: 1196, top: 4185, width: 1192, height: 1490, maxWidth: 820 },
  { name: "state-03", left: 2392, top: 4185, width: 1192, height: 1490, maxWidth: 820 },
];

async function cropCharacter(id) {
  const input = path.join(sourceDir, `${Number(id)}.png`);
  for (const cut of shared) {
    const output = path.join(outputDir, `character-${id}-${cut.name}.webp`);
    await sharp(input)
      .extract({ left: cut.left, top: cut.top, width: cut.width, height: cut.height })
      .resize({ width: cut.maxWidth, withoutEnlargement: true })
      .webp({ quality: 88, smartSubsample: true })
      .toFile(output);
    console.log(path.relative(root, output));
  }
}

Promise.all([cropCharacter("01"), cropCharacter("02")]).catch((error) => {
  console.error(error);
  process.exit(1);
});
