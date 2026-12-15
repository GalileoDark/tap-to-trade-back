import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";

const moduleName = process.argv[2]?.trim();

if (!moduleName) {
    console.error("Uso: node create-module.mjs <nombre-modulo> [ruta-base]");
    console.error("Ejemplo: node create-module.mjs user src");
    process.exit(1);
}

const baseDir = resolve(process.argv[3] ?? "src");
const moduleRoot = resolve(baseDir, moduleName);

const folders = [
    "application/use-case",
    "domain/entities",
    "domain/errors",
    "domain/ports",
    "infrastructure/controller",
    "infrastructure/persistence",
];

await Promise.all(
    folders.map((folder) =>
        mkdir(resolve(moduleRoot, folder), { recursive: true })
    )
);

console.log(`Estructura creada en: ${moduleRoot}`);