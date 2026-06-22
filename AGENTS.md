# AGENTS.md

Panduan untuk agen AI (Antigravity, ChatGPT, Claude, Gemini, Cursor, dan lainnya) saat mengembangkan proyek ini.

---

# Aturan Umum

1. Selalu gunakan Bahasa Indonesia untuk penjelasan dan komentar.
2. Jangan membuat file atau folder yang tidak diperlukan.
3. Selalu prioritaskan maintainability dan scalability.
4. Gunakan prinsip SOLID, DRY, dan Clean Architecture.
5. Hindari file dengan panjang lebih dari 300 baris.
6. Pisahkan tanggung jawab setiap modul.
7. Jangan melakukan refactor besar tanpa alasan yang jelas.
8. Jangan menghapus kode yang masih digunakan.
9. Jangan membuat duplikasi kode.
10. Selalu periksa dependensi sebelum menambah library baru.

---

# Tujuan Framework

Framework ini adalah framework backend yang ringan, modular, dan extensible.

Fitur utama:

* Router
* Middleware
* Request
* Response
* Context
* Exception handling
* Plugin system
* Dependency Injection
* Configuration
* Validation
* Testing

---

# Struktur Folder

```text
src/
├── core/
├── router/
├── middleware/
├── request/
├── response/
├── context/
├── exceptions/
├── plugins/
├── container/
├── config/
├── validation/
├── utils/
├── types/
└── index.ts

tests/
examples/
docs/
```

Jangan membuat folder baru kecuali benar-benar diperlukan.

---

# Aturan Arsitektur

## Core

Berisi:

* Application
* Lifecycle
* Bootstrap

Core tidak boleh bergantung pada modul lain.

---

## Router

Berisi:

* Route
* RouteMatcher
* RouteRegistry

Router tidak boleh mengetahui implementasi middleware.

---

## Middleware

Middleware harus berbentuk:

```ts
type Middleware = (
  ctx: Context,
  next: () => Promise<void>
) => Promise<void>;
```

Middleware harus dapat di-chain.

---

## Request

Request hanya bertanggung jawab membaca data dari request.

Contoh:

* params
* body
* headers
* query

---

## Response

Response hanya bertanggung jawab mengirim output.

Contoh:

* json()
* text()
* html()
* status()

---

## Context

Context menjadi penghubung Request dan Response.

Context harus ringan dan immutable sebisa mungkin.

---

## Plugin System

Plugin harus dapat didaftarkan seperti:

```ts
app.usePlugin(plugin);
```

Plugin tidak boleh memodifikasi core secara langsung.

---

## Dependency Injection

Gunakan service container.

Contoh:

```ts
container.register()
container.resolve()
```

---

# Coding Style

Gunakan:

* TypeScript strict mode.
* ES Modules.
* Named export.
* Async/await.
* Early return.

Hindari:

* any
* nested if berlebihan
* callback hell
* class yang terlalu besar
* file god object

---

# Naming Convention

Class:

```ts
UserService
Router
Application
```

Interface:

```ts
IContainer
IRouter
```

Type:

```ts
Middleware
Handler
RouteConfig
```

Function:

```ts
createRouter()
registerPlugin()
matchRoute()
```

Folder:

gunakan lowercase.

Contoh:

```text
middleware
router
core
plugins
```

---

# Testing

Gunakan Vitest.

Setiap fitur baru wajib memiliki test.

Struktur:

```text
tests/
├── core/
├── router/
├── middleware/
├── plugins/
└── integration/
```

---

# Dokumentasi

Setiap public API wajib memiliki:

* deskripsi
* parameter
* return value
* contoh penggunaan

Gunakan TSDoc.

---

# Performa

Prioritaskan:

1. Simplicity.
2. Readability.
3. Maintainability.
4. Performance.

Jangan melakukan optimasi prematur.

---

# Saat Menambahkan Fitur Baru

Ikuti langkah berikut:

1. Analisis kebutuhan.
2. Rancang struktur file.
3. Implementasikan fitur.
4. Tambahkan unit test.
5. Tambahkan dokumentasi.
6. Pastikan tidak merusak API yang sudah ada.

---

# Larangan

Jangan:

* membuat file besar yang mencampur banyak tanggung jawab.
* menggunakan any tanpa alasan kuat.
* menambahkan dependency yang tidak diperlukan.
* mengubah public API tanpa kompatibilitas.
* melakukan refactor besar tanpa instruksi.
* membuat kode yang sulit diuji.
* membuat circular dependency.

---

# Prioritas

Urutan prioritas:

1. Correctness.
2. Maintainability.
3. Readability.
4. Extensibility.
5. Performance.

Jika terjadi konflik, ikuti urutan prioritas di atas.
