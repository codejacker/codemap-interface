import { readFile, stat } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const index = await readFile(resolve(root, "index.html"), "utf8");
const styles = await readFile(resolve(root, "styles.css"), "utf8");
const mapPath = resolve(root, "demo/map.html");
const map = await readFile(mapPath, "utf8");
const mapStats = await stat(mapPath);

const checks = [
  [index.includes('src="demo/map.html"'), "landing page embeds the real map"],
  [index.includes('href="demo/map.html"'), "landing page offers a full-screen map"],
  [index.includes('name="viewport"'), "landing page declares a mobile viewport"],
  [index.includes('id="reality"'), "landing page explains how the map stays anchored in reality"],
  [index.includes("Parse the code") && index.includes("Cluster, then name")
    && index.includes("Keep unknowns visible") && index.includes("Guide the agent"),
  "landing page names all four evidence mechanisms"],
  [styles.includes("@media (max-width: 560px)"), "landing page includes a phone layout"],
  [!index.toLowerCase().includes("nebius"), "Nebius branding is absent"],
  [map.includes('id="codemap-data"'), "demo contains a generated Codemap graph"],
  [map.includes("architecture-shell"), "demo contains the architecture interaction shell"],
  [map.includes("multi_purpose_agent"), "demo identifies its repository"],
  [map.includes('matchMedia("(max-width: 600px)")'), "demo collapses its drawer initially on phones"],
  [!map.includes("/Users/edenlalum"), "demo does not expose the local absolute path"],
  [mapStats.size < 20 * 1024 * 1024, "demo stays below the 20 MB page budget"],
];

const failures = checks.filter(([passed]) => !passed);
for (const [passed, label] of checks) {
  console.log(`${passed ? "PASS" : "FAIL"} ${label}`);
}

if (failures.length > 0) process.exitCode = 1;
