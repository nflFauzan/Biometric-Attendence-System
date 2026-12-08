# Show Password Login Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Menambahkan tombol toggle tampilkan/sembunyikan password (`Eye` / `EyeOff`) pada halaman login (`LoginPage`).

**Architecture:** Menggunakan state lokal `showPassword` (`false` secara default) di `LoginPage.tsx` untuk mengubah atribut `type` pada `<Input id="password">` antara `"password"` dan `"text"`. Input dibungkus kontainer `relative` dengan padding kanan ekstra (`pr-11`) dan tombol ikon `type="button"` dari `lucide-react` di sisi kanan agar selaras dengan desain panel kaca (`gw-panel gw-glass`).

**Tech Stack:** React 19, TypeScript, Tailwind CSS v4, `lucide-react`, Vitest, React Testing Library.

**Spec:** Permintaan pengguna langsung: menambahkan fitur show password ketika login.

## Global Constraints

- Bahasa antarmuka dan label aksesibilitas menggunakan Bahasa Indonesia yang konsisten dengan `LoginPage.tsx`.
- Tetap mempertahankan `id="password"` dan `<Label htmlFor="password">` agar asosiasi label dan pengujian `getByLabelText('Password')` tetap berfungsi.
- Tetap mempertahankan gaya glassmorphism (`rounded-xl border-white/20 bg-white/10 dark:bg-white/5 backdrop-blur-sm focus-visible:ring-gold-400`).
- Tidak mengubah kontrak API login (`POST /api/auth/login`).

## Review Focus

- Mengklik tombol toggle tidak boleh men-submit form login (`type="button"` wajib disetel).
- Nilai `password` yang sudah diketik tetap utuh saat berpindah antara mode tersembunyi (`password`) dan terlihat (`text`).
- Label aksesibilitas (`aria-label` dan `aria-pressed`) harus berubah sesuai status visibilitas (`"Tampilkan password"` ↔ `"Sembunyikan password"`).
- Teks password yang panjang tidak boleh tertutup oleh tombol ikon (`pr-11` pada `Input`).
- Form tetap bisa disubmit dengan normal (klik tombol `Masuk` atau tekan `Enter`) baik saat password tersembunyi maupun terlihat.

---

### Task 1: Tambah Toggle Show/Hide Password di `LoginPage`

**Files:**
- Modify: `frontend/src/pages/LoginPage.tsx:1,26-30,101-113`
- Test: `frontend/src/pages/LoginPage.test.tsx:122-129`

**Interfaces:**
- Consumes: `Eye`, `EyeOff` dari `lucide-react`; `Input` dari `@/components/ui/input`; `Label` dari `@/components/ui/label`.
- Produces: Kontrol toggle visibilitas password di `LoginPage` dengan `aria-label` `"Tampilkan password"` / `"Sembunyikan password"` dan `aria-pressed`.

- [ ] **Step 1: Tulis failing tests di `frontend/src/pages/LoginPage.test.tsx`**

Tambahkan test case di dalam blok `describe('LoginPage', ...)` untuk memverifikasi:
1. Secara default input password bertipe `password` dan tombol toggle berlabel `"Tampilkan password"` dengan `aria-pressed="false"`.
2. Mengklik tombol toggle mengubah `type` menjadi `text`, menjaga nilai input tetap sama, mengubah label menjadi `"Sembunyikan password"` dengan `aria-pressed="true"`, serta tidak memicu request `POST /api/auth/login`.
3. Mengklik tombol toggle kembali mengembalikan `type` menjadi `password` dan `aria-pressed="false"`.
4. Submit form tetap mengirimkan password yang benar saat password dalam keadaan terlihat (`type="text"`).

```tsx
  it('dapat menampilkan dan menyembunyikan password tanpa men-submit form', () => {
    mockFetch({ 'GET /api/auth/me': () => ({ status: 401 }) })
    renderLogin()

    const passwordInput = screen.getByLabelText('Password') as HTMLInputElement
    fireEvent.change(passwordInput, { target: { value: 'rahasia-123' } })

    const toggleButton = screen.getByRole('button', { name: 'Tampilkan password' })
    expect(passwordInput).toHaveAttribute('type', 'password')
    expect(toggleButton).toHaveAttribute('aria-pressed', 'false')

    fireEvent.click(toggleButton)
    expect(passwordInput).toHaveAttribute('type', 'text')
    expect(passwordInput.value).toBe('rahasia-123')
    expect(screen.getByRole('button', { name: 'Sembunyikan password' })).toHaveAttribute('aria-pressed', 'true')

    fireEvent.click(screen.getByRole('button', { name: 'Sembunyikan password' }))
    expect(passwordInput).toHaveAttribute('type', 'password')
    expect(screen.getByRole('button', { name: 'Tampilkan password' })).toHaveAttribute('aria-pressed', 'false')
  })

  it('tetap mengirim password yang benar saat password ditampilkan', async () => {
    const fetchFn = mockFetch({
      'GET /api/auth/me': () => ({ status: 401 }),
      'GET /api/auth/csrf': () => ({ status: 200, body: {} }),
      'POST /api/auth/login': () => ({
        status: 200,
        body: { username: 'owner', role: 'OWNER', employeeId: null, employeeName: null, mustChangePassword: false },
      }),
    })
    renderLogin()

    fireEvent.click(screen.getByRole('button', { name: 'Tampilkan password' }))
    submit('owner', 'rahasia-123')

    expect(await screen.findByText('Dasbor')).toBeInTheDocument()
    const loginCall = fetchFn.mock.calls.find(([url, init]) => url === '/api/auth/login' && init?.method === 'POST')
    expect(JSON.parse(loginCall?.[1]?.body as string)).toEqual({ username: 'owner', password: 'rahasia-123' })
  })
```

- [ ] **Step 2: Jalankan test untuk memastikan test baru gagal**

Run: `cd frontend; npx vitest run src/pages/LoginPage.test.tsx`
Expected: FAIL karena tombol dengan accessible name `"Tampilkan password"` belum ada di `LoginPage`.

- [ ] **Step 3: Implementasikan toggle show/hide password di `frontend/src/pages/LoginPage.tsx`**

1. Impor `Eye` dan `EyeOff` dari `'lucide-react'`.
2. Tambahkan state `const [showPassword, setShowPassword] = useState(false)` di `LoginPage`.
3. Bungkus `<Input id="password" ... />` dengan `<div className="relative">`:
   - Ubah `type={showPassword ? 'text' : 'password'}`.
   - Tambahkan `pr-11` pada `className` input agar teks tidak tertumpuk ikon.
   - Tambahkan `<button type="button" ...>` di dalam kontainer `relative` (posisi `absolute inset-y-0 right-0 flex items-center px-3 text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded-r-xl`), dengan:
     - `aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}`
     - `aria-pressed={showPassword}`
     - `onClick={() => setShowPassword((prev) => !prev)}`
     - Konten ikon: `{showPassword ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}`

- [ ] **Step 4: Jalankan test `LoginPage.test.tsx` untuk memastikan lulus**

Run: `cd frontend; npx vitest run src/pages/LoginPage.test.tsx`
Expected: PASS (seluruh test di `LoginPage.test.tsx` hijau).

- [ ] **Step 5: Commit perubahan Task 1**

```bash
git add frontend/src/pages/LoginPage.tsx frontend/src/pages/LoginPage.test.tsx
git commit -m "feat(login): add show/hide password toggle"
```

---

### Task 2: Verifikasi Lint, Build, dan Seluruh Test Frontend

**Files:**
- Verify: `frontend/src/pages/LoginPage.tsx`, `frontend/src/pages/LoginPage.test.tsx`

- [ ] **Step 1: Jalankan linter (`oxlint`)**

Run: `cd frontend; npm run lint`
Expected: Exit code 0 tanpa error baru.

- [ ] **Step 2: Jalankan TypeScript check dan production build**

Run: `cd frontend; npm run build`
Expected: `tsc -b && vite build` selesai dengan exit code 0.

- [ ] **Step 3: Jalankan seluruh test suite frontend**

Run: `cd frontend; npm test`
Expected: Seluruh test vitest lulus tanpa kegagalan.
