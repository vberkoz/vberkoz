import { readFile } from "node:fs/promises";
import yaml from "js-yaml";

async function readYamlDocument(filePath) {
  const source = await readFile(filePath, "utf8");
  return yaml.load(source) ?? {};
}

export { readYamlDocument };
