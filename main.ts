import * as fs from "node:fs";

const SENTENCE =
  "My grandmother's soto ayam in her Solo kitchen, turmeric steam fogging my glasses while she ladled broth over rice, still tastes like the safest seat I ever took.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", SENTENCE, "utf8");
