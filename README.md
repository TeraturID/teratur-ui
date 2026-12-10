# 🌿 TERATUR (Management System)

**TERATUR** adalah aplikasi manajemen operasional berbasis web yang dirancang untuk keteraturan, efisiensi, dan pertumbuhan bisnis. Nama "TERATUR" mencerminkan visi aplikasi ini: memberikan kontrol penuh dan alur kerja yang rapi bagi penggunanya.

## 🚀 Tech Stack

- **Framework:** React 19 (TypeScript)
- **Build Tool:** Vite
- **UI Library:** Ant Design (Custom Theme)
- **Styling:** Tailwind CSS
- **State Management:** Zustand
- **Data Fetching:** TanStack Query (React Query) & Axios
- **Form Handling:** React Hook Form & Zod (Validation)
- **Routing:** React Router 7

## 🎨 Brand Identity (Color Palette)

Aplikasi ini menggunakan warna-warna yang melambangkan stabilitas dan pertumbuhan:
- **Primary Green (#84C163):** Pertumbuhan & Produktivitas.
- **Primary Blue (#337DBC):** Profesionalisme & Stabilitas.
- **Teal (#63B7B0):** Keseimbangan & Inovasi.
- **Black (#000000):** Ketegasan & Kontras.

## 📁 Struktur Folder

Proyek ini menggunakan **Feature-Based Architecture**:

```text
src/
├── api/              # Konfigurasi Axios & API Client Global
├── components/
│   ├── ui/           # Base UI Components (AntD Wrappers)
│   └── shared/       # Komponen global (Navbar, Sidebar, dll)
├── features/         # Logika bisnis per modul (Auth, Inventory, dll)
│   └── [feature]/
│       ├── api/      # API calls khusus fitur
│       ├── components/ # UI khusus fitur
│       ├── hooks/    # Custom hooks & Business logic
│       └── types/    # TypeScript definitions
├── pages/            # Komponen halaman (Routes Entry)
├── router/           # Konfigurasi routing
└── utils/            # Helper functions (Formatters, dll)
```

## 🛠️ Cara Menjalankan Proyek

1. **Clone repositori:**
   ```bash
   git clone [url-repo]
   ```

2. **Instal dependensi:**
   ```bash
   npm install
   ```

3. **Jalankan mode pengembangan:**
   ```bash
   npm run dev
   ```

4. **Build untuk produksi:**
   ```bash
   npm run build
   ```

## 📋 Prinsip Pengembangan

1. **Type Safety:** Selalu gunakan TypeScript secara ketat. Hindari penggunaan `any`.
2. **Surgical Updates:** Ubah kode secara spesifik dan hindari refactoring masif tanpa diskusi.
3. **Reusable Logic:** Pisahkan logika bisnis ke dalam *Custom Hooks* di dalam folder fitur masing-masing.
4. **Consistency:** Gunakan komponen dari `src/components/ui` untuk menjaga konsistensi visual.

---
Built with ❤️ by the TERATUR Team.
