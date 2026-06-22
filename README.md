# ⚡ anjayJS Web Framework

**anjayJS** adalah custom web framework backend yang ringan, berkinerja tinggi, modular, dan extensible, dibangun di atas runtime **Bun** sesuai dengan panduan arsitektur bersih di [AGENTS.md](file:///e:/vscode%20project/iseng1/elisiajs-test/AGENTS.md).

## 🚀 Fitur Utama
- **Radix Tree Router:** Pencocokan rute berkecepatan tinggi $O(L)$ untuk rute statis, dinamis (`:id`), dan wildcard (`*`).
- **Onion Middleware Pipeline:** Chaining middleware asinkron bergaya modern (seperti Koa/Fastify).
- **Dependency Injection (IoC Container):** Service container bawaan (`IContainer`) untuk registrasi dependency singleton/transient otomatis.
- **Stateful Context:** Pengiriman payload antar middleware secara aman melalui `ctx.state`.
- **Plugin System:** Antarmuka plugin `IPlugin` untuk memperluas fungsionalitas core secara decoupled.
- **Graceful Lifecycle Hooks:** Penanganan event hooks `beforeStart`, `afterStart`, dan `beforeStop`.

## 📁 Struktur Folder
```text
src/
├── core/         # Application, Lifecycle, Bootstrap
├── router/       # Route, RouteMatcher, RouteRegistry
├── request/      # Request Wrapper (headers, body, params, query)
├── response/     # Response Wrapper (json, text, html, status)
├── context/      # Bridging Request & Response (Immutable context)
├── middleware/   # Onion middleware composing
├── container/    # Dependency Injection Container
└── plugins/      # Plugin Interface
```

## 🛠️ Cara Penggunaan

### 1. Inisialisasi & Jalankan Dev Server
Untuk memulai server dev contoh (`examples/index.ts`):
```bash
bun run dev
```

### 2. Jalankan Unit Test
Untuk memverifikasi fungsionalitas unit test framework:
```bash
bun run test
```

### 3. Contoh Penulisan Kode
```typescript
import { Application, Container, Context, IPlugin, Middleware } from "./src";

const app = new Application();
const container = new Container();

// Register Database Service
class DB {
  query() { return "Connected"; }
}
container.register("db", DB);

// Register Route
app.get("/api/status", (ctx) => {
  const db = container.resolve<DB>("db");
  return { status: "OK", db: db.query() };
});

app.listen(3000, () => {
  console.log("⚡ anjayJS is listening on http://localhost:3000");
});
```