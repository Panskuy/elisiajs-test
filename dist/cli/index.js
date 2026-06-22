#!/usr/bin/env bun
import { writeFileSync, existsSync, mkdirSync } from "fs";
import { join } from "path";
const args = process.argv.slice(2);
const command = args[0];
const name = args[1];
if (!command || !name) {
    printHelp();
    process.exit(0);
}
// Ensure the name starts with a capitalized letter for standard naming conventions
const capitalizedName = name.charAt(0).toUpperCase() + name.slice(1);
const lowercaseName = name.toLowerCase();
const projectRoot = process.cwd();
switch (command) {
    case "create:controller":
        createController();
        break;
    case "create:middleware":
        createMiddleware();
        break;
    case "create:route":
        createRoute();
        break;
    default:
        console.error(`❌ Perintah tidak dikenal: "${command}"`);
        printHelp();
        process.exit(1);
}
function printHelp() {
    console.log(`
🚀 anjayJS CLI Generator v1.0.52
===================================
Cara penggunaan:
  bun x anjayjs <perintah> <nama>

Daftar perintah:
  create:controller <nama>   - Membuat controller baru di src/controllers/
  create:middleware <nama>   - Membuat middleware baru di src/middlewares/
  create:route <nama>        - Membuat rute baru di src/routes/

Contoh:
  bun x anjayjs create:middleware Auth
  bun x anjayjs create:controller User
  `);
}
function createController() {
    const dirPath = join(projectRoot, "src", "controllers");
    const filePath = join(dirPath, `${lowercaseName}.controller.ts`);
    ensureDirExists(dirPath);
    if (existsSync(filePath)) {
        console.error(`⚠️ File controller sudah ada: src/controllers/${lowercaseName}.controller.ts`);
        process.exit(1);
    }
    const template = `import { Context } from "anjayjs";

/**
 * Controller to handle business logic for ${capitalizedName}
 */
export const get${capitalizedName} = (ctx: Context) => {
  return {
    status: "success",
    message: "Data ${lowercaseName} berhasil diambil!",
    data: {
      name: "${capitalizedName} Example",
    },
  };
};

export const create${capitalizedName} = (ctx: Context) => {
  const body = ctx.state.body;

  return ctx.res.status(201).json({
    status: "success",
    message: "${capitalizedName} baru berhasil dibuat!",
    data: body,
  });
};
`;
    writeFileSync(filePath, template, "utf-8");
    console.log(`✨ Sukses membuat controller: src/controllers/${lowercaseName}.controller.ts`);
}
function createMiddleware() {
    const dirPath = join(projectRoot, "src", "middlewares");
    const filePath = join(dirPath, `${lowercaseName}.middleware.ts`);
    ensureDirExists(dirPath);
    if (existsSync(filePath)) {
        console.error(`⚠️ File middleware sudah ada: src/middlewares/${lowercaseName}.middleware.ts`);
        process.exit(1);
    }
    const template = `import { Context, Middleware } from "anjayjs";

/**
 * Custom Middleware for ${capitalizedName}
 */
export const ${lowercaseName}Middleware: Middleware = async (ctx: Context, next) => {
  // Contoh logika: Memeriksa header atau data
  console.log("📡 [Middleware] ${capitalizedName} Middleware dijalankan");

  // Lanjutkan eksekusi ke middleware/handler berikutnya
  await next();
};
`;
    writeFileSync(filePath, template, "utf-8");
    console.log(`✨ Sukses membuat middleware: src/middlewares/${lowercaseName}.middleware.ts`);
}
function createRoute() {
    const dirPath = join(projectRoot, "src", "routes");
    const filePath = join(dirPath, `${lowercaseName}.route.ts`);
    ensureDirExists(dirPath);
    if (existsSync(filePath)) {
        console.error(`⚠️ File rute sudah ada: src/routes/${lowercaseName}.route.ts`);
        process.exit(1);
    }
    const template = `import { Application } from "anjayjs";
import { get${capitalizedName}, create${capitalizedName} } from "../controllers/${lowercaseName}.controller";

/**
 * Register routes for the ${lowercaseName} endpoint
 */
export const ${lowercaseName}Routes = (router: Application) => {
  // GET /api/v1/${lowercaseName}
  router.get("/", get${capitalizedName});

  // POST /api/v1/${lowercaseName}
  router.post("/", create${capitalizedName});
};
`;
    writeFileSync(filePath, template, "utf-8");
    console.log(`✨ Sukses membuat rute: src/routes/${lowercaseName}.route.ts`);
}
function ensureDirExists(dir) {
    if (!existsSync(dir)) {
        mkdirSync(dir, { recursive: true });
    }
}
