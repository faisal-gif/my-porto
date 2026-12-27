// Sumber data terpusat untuk section Projects & halaman detail proyek.
// Menambah proyek = tambah satu object di sini, layout tidak perlu disentuh.
// category: 'frontend' | 'backend' | 'platform'
// code: kode bursa 4 huruf; figure: angka kunci yang tampil di pita & daftar.
// gain: true hanya bila figure adalah hasil terukur (tampil dengan tanda naik).
//
// name, url, stack, dan impact.id disalin dari doc/proyek.json (sumber resmi).
// role/challenge/solution/result adalah draf turunan — perlu direview pemilik.

export const projects = [
  {
    slug: 'times-nasional',
    code: 'TNAS',
    gain: true,
    figure: { id: '~90% lebih cepat', en: '~90% faster' },
    name: 'TIMES Nasional',
    url: 'https://timesindonesia.co.id/',
    category: 'frontend',
    stack: ['Next.js 15', 'React 19', 'Tailwind CSS', 'daisyUI', 'Motion', 'PM2', 'VPS'],
    impact: {
      id: 'Memodernisasi antarmuka pengguna skala nasional dan meningkatkan performa web (loading speed) secara menyeluruh untuk memberikan pengalaman pembaca yang optimal.',
      en: 'Modernised the user interface at national scale and improved web performance (loading speed) across the board to deliver an optimal reading experience.',
    },
    role: {
      id: 'Full Stack Web Developer — penanggung jawab frontend portal utama.',
      en: 'Full Stack Web Developer — owner of the main portal frontend.',
    },
    challenge: {
      id: 'Portal utama melayani traffic nasional dengan antarmuka yang sudah tertinggal dan waktu muat yang berat, sementara perubahan tidak boleh mengganggu kebiasaan membaca pengunjung yang sudah terbentuk.',
      en: 'The main portal served national traffic on a dated interface with heavy load times, yet any change had to avoid disrupting reading habits its audience already relied on.',
    },
    solution: {
      id: 'Membangun ulang portal di atas Next.js 15 (App Router) dan React 19 dengan Tailwind CSS dan daisyUI: halaman kanal, fokus, tag, foto, penulis, pencarian, versi AMP, penampil e-koran yang bisa di-zoom, serta sitemap dan feed. Pemanggilan data dipindah ke helper fetch di sisi server, dan aplikasi berjalan di VPS di bawah PM2.',
      en: 'Rebuilt the portal on Next.js 15 (App Router) and React 19 with Tailwind CSS and daisyUI: channel, focus, tag, photo, writer, and search pages, AMP versions, a zoomable e-paper viewer, plus sitemaps and feeds. Data fetching moved to a server-side fetch helper, and the app runs on a VPS under PM2.',
    },
    result: {
      id: 'Portal nasional melayani 6,5 juta+ pengguna dan 9,8 juta page view sepanjang 2026. Tampilan modern yang konsisten di seluruh kanal, Core Web Vitals dari failed menjadi passed, dan halaman utama hingga ~90% lebih cepat. Portal kini juga punya akun pembaca: komentar dengan login Google (sesi di cookie httpOnly), simpan berita, dan sambungan akun Kopi Times.',
      en: 'The national portal served 6.5M+ users and 9.8M page views in 2026. A modern, consistent look across every channel, Core Web Vitals moved from failed to passed, and key pages became up to ~90% faster. The portal now also has reader accounts: Google sign-in comments (session in an httpOnly cookie), bookmarks, and Kopi Times account linking.',
    },
  },
  {
    slug: 'times-daerah',
    code: 'TDAE',
    figure: { id: 'Multi-subdomain', en: 'Multi-subdomain' },
    name: 'TIMES Daerah',
    url: 'https://malang.times.co.id/',
    category: 'frontend',
    stack: ['Next.js', 'Git', 'PM2', 'VPS'],
    impact: {
      id: 'Mengembangkan antarmuka publik berbasis arsitektur multi-subdomain yang cepat dan responsif untuk mendistribusikan berita spesifik pada setiap jaringan regional.',
      en: 'Built a fast, responsive public interface on a multi-subdomain architecture to distribute region-specific news across every regional network.',
    },
    role: {
      id: 'Full Stack Web Developer — frontend seluruh subdomain daerah.',
      en: 'Full Stack Web Developer — frontend for every regional subdomain.',
    },
    challenge: {
      id: 'Setiap daerah membutuhkan portalnya sendiri, namun memelihara puluhan basis kode terpisah tidak berkelanjutan bagi tim kecil.',
      en: 'Every region needed its own portal, yet maintaining dozens of separate codebases was not sustainable for a small team.',
    },
    solution: {
      id: 'Satu basis kode Next.js yang menentukan konten berdasarkan subdomain saat permintaan masuk, dengan tata letak dan komponen bersama serta identitas tiap daerah yang dapat dikonfigurasi.',
      en: 'A single Next.js codebase that resolves content by subdomain at request time, sharing layout and components while keeping each region’s identity configurable.',
    },
    result: {
      id: 'Menambah portal daerah baru menjadi urusan konfigurasi, bukan pengembangan dari nol — biaya pemeliharaan turun drastis.',
      en: 'Launching a new regional portal became a configuration task rather than a build from scratch, cutting maintenance cost sharply.',
    },
  },
  {
    slug: 'api-portal-nasional',
    code: 'APIN',
    figure: { id: '41 endpoint → Go', en: '41 endpoints → Go' },
    name: 'API Portal Nasional',
    url: null,
    category: 'backend',
    stack: ['Go', 'Gin', 'PHP Slim', 'REST API', 'MySQL', 'Docker', 'Git', 'VPS'],
    impact: {
      id: 'Mengoptimalkan API portal nasional untuk lonjakan traffic skala nasional, lalu memigrasikannya dari PHP (Slim) ke Go (Gin) sebagai pengganti langsung: 41 endpoint dengan kontrak API yang dipertahankan.',
      en: 'Optimised the national portal API for national-scale traffic surges, then migrated it from PHP (Slim) to Go (Gin) as a drop-in replacement: 41 endpoints with the API contract preserved.',
    },
    role: {
      id: 'Full Stack Web Developer — backend dan optimasi basis data.',
      en: 'Full Stack Web Developer — backend and database optimisation.',
    },
    challenge: {
      id: 'API lama melambat justru ketika paling dibutuhkan: saat berita besar memicu lonjakan pembaca serentak.',
      en: 'The legacy API slowed down exactly when it mattered most: when a big story drove a simultaneous surge of readers.',
    },
    solution: {
      id: 'Menelusuri jalur permintaan yang paling sering dipakai, menulis ulang kueri yang boros, dan menambahkan indeks yang tepat. Setelah itu seluruh API diport ke Go (Gin) dengan arsitektur handler → service → repository, SQL yang sama, cache TTL in-memory, autentikasi x-api-key, dokumentasi OpenAPI/Swagger (dengan test yang gagal bila ada route belum terdokumentasi), dan image Docker.',
      en: 'Traced the hottest request paths, rewrote wasteful queries, and added the right indexes. Then ported the whole API to Go (Gin) with a handler → service → repository architecture, the same SQL, an in-memory TTL cache, x-api-key auth, OpenAPI/Swagger docs (with a test that fails when a route is undocumented), and a Docker image.',
    },
    result: {
      id: 'Ke-41 endpoint versi Go lolos smoke-test langsung ke database produksi dengan bentuk respons yang sama seperti versi Slim, sehingga frontend dan aplikasi tidak perlu diubah. Fondasi baru ini juga dipakai untuk fitur pembaca: komentar dengan login Google, simpan berita, dan sambungan akun Kopi Times.',
      en: 'All 41 Go endpoints passed a live smoke test against the production database with the same response shapes as the Slim version, so the frontend and apps needed no changes. The new base also carries reader features: Google sign-in comments, bookmarks, and Kopi Times account linking.',
    },
  },
  {
    slug: 'api-portal-regional',
    code: 'APIR',
    figure: { id: 'Nest.js → Go', en: 'Nest.js → Go' },
    name: 'API Portal Regional (Daerah)',
    url: null,
    category: 'backend',
    stack: ['Go', 'Gin', 'Nest.js', 'REST API', 'MySQL', 'Docker', 'Git', 'VPS'],
    impact: {
      id: 'Merancang API terpusat untuk seluruh portal daerah dengan Nest.js, lalu memigrasikannya ke Go (Gin) dengan kontrak HTTP yang sama agar muat di server ber-RAM 2 GB.',
      en: 'Designed a centralised API for every regional portal in Nest.js, then migrated it to Go (Gin) with the same HTTP contract so it fits a 2 GB RAM server.',
    },
    role: {
      id: 'Full Stack Web Developer — perancang sekaligus pembangun arsitektur API.',
      en: 'Full Stack Web Developer — designed and built the API architecture.',
    },
    challenge: {
      id: 'Portal daerah membutuhkan satu sumber data yang mampu melayani banyak subdomain sekaligus, tanpa menduplikasi logika di tiap portal.',
      en: 'Regional portals needed one data source able to serve many subdomains at once, without duplicating logic in each portal.',
    },
    solution: {
      id: 'Versi pertama dibangun sebagai API Nest.js modular dengan resolusi subdomain sebagai lapisan tersendiri. Versi Go memport 18 endpoint dengan path, parameter, dan bentuk JSON yang sama, lalu menambahkan batas page/limit, rate limit untuk endpoint tulis, timeout server, pencatatan pembaca unik per hari, dan dokumentasi OpenAPI.',
      en: 'The first version was a modular Nest.js API with subdomain resolution as its own layer. The Go version ports 18 endpoints with the same paths, parameters, and JSON shapes, then adds page/limit bounds, write-endpoint rate limiting, server timeouts, daily unique-reader tracking, and OpenAPI docs.',
    },
    result: {
      id: 'Respons JSON versi Go dibandingkan otomatis dengan versi Nest dan hasilnya identik (kecuali perbedaan yang disengaja). Aplikasi dikemas sebagai image Docker distroless sekitar 27 MB dengan batas memori 256 MB, dan penambahan daerah baru tetap tidak menyentuh kode backend.',
      en: 'The Go responses were diffed automatically against the Nest version and came out identical (apart from deliberate fixes). It ships as a ~27 MB distroless Docker image with a 256 MB memory cap, and onboarding a new region still needs no backend code.',
    },
  },
  {
    slug: 'newsroom',
    code: 'NWSR',
    gain: true,
    figure: { id: '3 → 1 CMS', en: '3 → 1 CMS' },
    name: 'Newsroom',
    url: null,
    category: 'platform',
    stack: ['Laravel', 'Inertia.js', 'React', 'MySQL', 'Git', 'VPS'],
    impact: {
      id: 'Menyatukan tiga sistem CMS (editor daerah, editor nasional, dan editor konten berbayar) untuk mengefisiensi anggaran operasional secara signifikan dan memungkinkan realokasi tim publisher ke tugas yang lebih strategis.',
      en: 'Merged three CMS systems (regional editor, national editor, and paid-content editor) into one, cutting operating budget significantly and freeing the publisher team for more strategic work.',
    },
    role: {
      id: 'Full Stack Web Developer — end-to-end, dari model data hingga antarmuka redaksi.',
      en: 'Full Stack Web Developer — end to end, from data model to the editorial interface.',
    },
    challenge: {
      id: 'Redaksi menjalankan tiga CMS berbeda untuk konten daerah, nasional, dan berbayar. Biaya operasional berjalan berlipat, dan publisher harus berpindah sistem untuk pekerjaan yang pada dasarnya sama.',
      en: 'The newsroom ran three different CMSs for regional, national, and paid content. Operating costs multiplied, and publishers had to switch systems for what was essentially the same work.',
    },
    solution: {
      id: 'Merancang satu CMS Laravel + Inertia + React yang menampung ketiga alur kerja: peran dan hak akses membedakan cakupan daerah, nasional, dan konten berbayar, sementara alur penyuntingan, media, dan penjadwalan dipakai bersama.',
      en: 'Designed a single Laravel + Inertia + React CMS holding all three workflows: roles and permissions separate regional, national, and paid-content scope, while editing, media, and scheduling flows are shared.',
    },
    result: {
      id: 'Satu sistem menggantikan tiga dan menerbitkan 49.000+ berita sepanjang 2026, anggaran operasional turun signifikan, dan tim publisher dapat direalokasi ke tugas yang lebih strategis.',
      en: 'One system replaced three and published 49,000+ articles in 2026, operating budget dropped significantly, and the publisher team was reassigned to more strategic work.',
    },
  },
  {
    slug: 'reporter',
    code: 'RPTR',
    gain: true,
    figure: { id: '~80 jurnalis', en: '~80 journalists' },
    name: 'Reporter',
    url: null,
    category: 'platform',
    stack: ['Laravel', 'Inertia.js', 'React', 'MySQL', 'Git', 'VPS'],
    impact: {
      id: 'Mempercepat dan menyederhanakan alur kerja redaksional dari tahap penulisan hingga penayangan; memberikan otonomi penuh bagi jurnalis untuk mengirim draf dan memantau status publikasi.',
      en: 'Sped up and simplified the editorial workflow from writing to publication, giving journalists full autonomy to submit drafts and track publication status.',
    },
    role: {
      id: 'Full Stack Web Developer — perancang alur kerja dan implementasi.',
      en: 'Full Stack Web Developer — workflow design and implementation.',
    },
    challenge: {
      id: 'Naskah jurnalis harus melewati beberapa perantara sebelum tayang, dan penulisnya tidak punya cara memantau posisi naskahnya sendiri. Berita kehilangan momentum, beban editor menumpuk.',
      en: 'Journalists’ copy passed through several intermediaries before going live, and writers had no way to see where their own piece stood. Stories lost momentum and editor workload piled up.',
    },
    solution: {
      id: 'Membangun ruang kerja khusus jurnalis dengan penyuntingan draf, unggah media, pengajuan publikasi, dan status naskah dalam satu layar, ditopang alur persetujuan berbasis peran yang memangkas langkah manual.',
      en: 'Built a journalist-facing workspace with draft editing, media upload, publish submission, and live status on one screen, backed by a role-based approval flow that removed manual steps.',
    },
    result: {
      id: 'Dipakai ~80 jurnalis: waktu dari naskah selesai hingga tayang memendek, jurnalis bisa memantau statusnya sendiri, dan editor fokus pada kualitas.',
      en: 'Used by ~80 journalists: time from finished copy to publication shortened, journalists could track status themselves, and editors focused on quality.',
    },
  },
  {
    slug: 'kopi-times',
    code: 'KOPI',
    gain: true,
    figure: { id: '1.912 trx', en: '1,912 txns' },
    name: 'Kopi Times',
    url: 'https://kopi.times.co.id/',
    category: 'platform',
    stack: ['Laravel 12', 'Inertia.js', 'React', 'Tailwind CSS', 'daisyUI', 'shadcn/ui', 'Tripay', 'Gemini API', 'MySQL', 'PHPUnit'],
    impact: {
      id: 'Membuka sumber pendapatan (revenue stream) baru melalui sistem pay-to-publish, memfasilitasi klien eksternal untuk membayar dan mempublikasikan berita secara mandiri menggunakan integrasi pembayaran otomatis Tripay.',
      en: 'Opened a new revenue stream through a pay-to-publish system, letting external clients pay for and publish news on their own via automated Tripay payment integration.',
    },
    role: {
      id: 'Full Stack Web Developer — produk komersial end-to-end termasuk integrasi pembayaran.',
      en: 'Full Stack Web Developer — end-to-end commercial product including the payment integration.',
    },
    challenge: {
      id: 'Ada permintaan dari klien eksternal untuk menerbitkan berita di portal, tetapi belum tersedia kanal mandiri maupun cara menagih dan memverifikasi pembayaran tanpa kerja manual.',
      en: 'External clients wanted to publish news on the portal, but there was no self-service channel and no way to charge and verify payment without manual work.',
    },
    solution: {
      id: 'Membangun aplikasi membership penulis di atas Laravel 12, Inertia 2, dan React: paket dan kuota tulisan dari database, CMS penulis dengan TinyMCE, kartu anggota yang dibuat otomatis, dan form Kirim Berita publik per event tanpa login. Pembayaran memakai Tripay closed payment dengan halaman pembayaran sendiri (pengguna tidak pernah keluar dari situs), status diterima lewat callback, ditambah program afiliasi 2 tingkat dengan pencatatan komisi otomatis.',
      en: 'Built a writer-membership app on Laravel 12, Inertia 2, and React: database-driven packages and writing quotas, a TinyMCE writer CMS, auto-generated member cards, and a public no-login news submission form per event. Payments use Tripay closed payment with a self-hosted payment page (users never leave the site) and callback-driven status, plus a two-tier affiliate program with automatic commission accrual.',
    },
    result: {
      id: 'Aliran pendapatan baru yang berjalan mandiri (1.912 transaksi dari 1.080 pengguna sepanjang 2026), dengan jejak transaksi yang dapat diaudit serta dashboard AI Business Insights (Gemini 1.5 Flash) di CMS yang menganalisis transaksi setahun menjadi temuan dan rekomendasi strategi. Logika pembayaran, atribusi referral, dan pembagian komisi afiliasi dijaga oleh feature test dan unit test PHPUnit.',
      en: 'A self-running new revenue stream (1,912 transactions from 1,080 users in 2026), with an auditable transaction trail plus an AI Business Insights dashboard (Gemini 1.5 Flash) in the CMS that analyzes a year of transactions into findings and strategy recommendations. Payment logic, referral attribution, and affiliate commission splits are covered by PHPUnit feature and unit tests.',
    },
  },
  {
    slug: 'ajp-times',
    code: 'AJPT',
    gain: true,
    figure: { id: '294 trx', en: '294 txns' },
    name: 'AJP Times',
    url: 'https://ajp.times.co.id/',
    category: 'platform',
    stack: ['Laravel 12', 'Inertia.js', 'React', 'Tailwind CSS', 'daisyUI', 'TinyMCE', 'Tripay', 'Gemini API', 'MySQL', 'PHPUnit'],
    impact: {
      id: 'Menyediakan platform monetisasi terpisah untuk layanan publikasi eksternal, mengotomatisasi alur transaksi, verifikasi pembayaran via Tripay, dan pelaporan penjualan secara real-time.',
      en: 'Provided a separate monetisation platform for external publication services, automating the transaction flow, payment verification via Tripay, and real-time sales reporting.',
    },
    role: {
      id: 'Full Stack Web Developer — pembangunan platform dan pelaporan.',
      en: 'Full Stack Web Developer — platform build and reporting.',
    },
    challenge: {
      id: 'Layanan publikasi eksternal butuh kanal monetisasi sendiri, terpisah dari kanal yang sudah ada. Transaksi dan verifikasi pembayaran masih manual, sehingga rekonsiliasi lambat dan manajemen tidak punya gambaran penjualan terkini.',
      en: 'External publication services needed their own monetisation channel, separate from existing ones. Transactions and payment verification were still manual, making reconciliation slow and leaving management without a current view of sales.',
    },
    solution: {
      id: 'Membangun AJP (Aplikasi Jurnalisme Positif) di atas Laravel 12, Inertia 2, dan React: lembaga memilih paket (kuota, durasi, distribusi Instagram, e-koran, WA Channel), membayar lewat Tripay di halaman pembayaran sendiri, lalu menulis di CMS dengan alur moderasi sebelum terbit di TIMES Indonesia. Program afiliasi 2 tingkat dipakai bersama dengan Kopi Times.',
      en: 'Built AJP (Aplikasi Jurnalisme Positif) on Laravel 12, Inertia 2, and React: institutions pick a package (quota, duration, Instagram, e-paper, and WA Channel distribution), pay through Tripay on a self-hosted payment page, then write in a CMS with a moderation flow before publication on TIMES Indonesia. The two-tier affiliate program is shared with Kopi Times.',
    },
    result: {
      id: '294 transaksi dari 155 pengguna sepanjang 2026, rekonsiliasi manual hilang, dan manajemen memperoleh laporan penjualan real-time beserta analisis AI Gemini 1.5 Flash, grafik tren omzet, dan performa paket. Rekonsiliasi pembayaran, kepemilikan berita, dan komisi afiliasi dijaga oleh test PHPUnit.',
      en: '294 transactions from 155 users in 2026, manual reconciliation disappeared, and management gained real-time sales reporting with Gemini 1.5 Flash analysis, revenue-trend charts, and package performance. Payment reconciliation, news ownership, and affiliate commissions are covered by PHPUnit tests.',
    },
  },
  {
    slug: 'times-event',
    code: 'EVNT',
    figure: { id: 'Tiket via Tripay', en: 'Tripay ticketing' },
    name: 'TIMES Event',
    url: 'https://event.times.co.id/',
    category: 'platform',
    stack: ['Laravel', 'Inertia.js', 'React', 'Tripay', 'MySQL', 'Git', 'VPS'],
    impact: {
      id: 'Mendigitalisasi operasional pendaftaran dan logistik untuk acara skala besar, terintegrasi dengan Tripay untuk mengotomatisasi transaksi pembayaran tiket atau biaya registrasi secara langsung dan aman.',
      en: 'Digitised registration and logistics operations for large-scale events, integrated with Tripay to automate ticket and registration fee payments directly and securely.',
    },
    role: {
      id: 'Full Stack Web Developer — platform event end-to-end.',
      en: 'Full Stack Web Developer — end-to-end event platform.',
    },
    challenge: {
      id: 'Pendaftaran acara masih bergantung pada formulir dan rekap manual, rawan salah hitung kuota serta menyulitkan panitia melacak peserta yang benar-benar sudah membayar.',
      en: 'Event registration still relied on manual forms and recaps, prone to quota miscounts and making it hard for organisers to track who had actually paid.',
    },
    solution: {
      id: 'Membangun platform pendaftaran daring dengan kuota per kategori tiket, pembayaran tiket dan biaya registrasi via Tripay, serta konfirmasi otomatis, dilengkapi panel panitia untuk memantau peserta dan kebutuhan logistik.',
      en: 'Built an online registration platform with per-ticket quotas, ticket and registration fee payments via Tripay, and automatic confirmation, plus an organiser panel to monitor attendees and logistics needs.',
    },
    result: {
      id: 'Panitia memperoleh data peserta yang akurat secara langsung dan pendaftaran berjalan tanpa rekap manual.',
      en: 'Organisers gained accurate attendee data instantly and registration ran without manual recaps.',
    },
  },
  {
    slug: 'internal-web-cdn-aws-storage',
    code: 'ICDN',
    figure: { id: 'Pipeline WebP', en: 'WebP pipeline' },
    name: 'Internal Web CDN & AWS Storage',
    url: null,
    category: 'backend',
    stack: ['Laravel 12', 'Inertia.js', 'React', 'shadcn/ui', 'AWS S3', 'Queues', 'OpenAPI', 'MySQL', 'PHPUnit'],
    impact: {
      id: 'Menyelesaikan masalah tingginya biaya server dengan beralih ke AWS; terbukti mengefisiensi anggaran infrastruktur penyimpanan foto dan media berkapasitas besar menjadi jauh lebih murah dan terukur.',
      en: 'Solved the problem of high server cost by moving to AWS, provably reducing the infrastructure budget for large-capacity photo and media storage to something far cheaper and more predictable.',
    },
    role: {
      id: 'Full Stack Web Developer — migrasi penyimpanan dan pembangunan antarmuka pengelolaannya.',
      en: 'Full Stack Web Developer — storage migration and the management interface built on top of it.',
    },
    challenge: {
      id: 'Foto dan media berkapasitas besar dari seluruh ekosistem menumpuk di penyimpanan peladen sendiri. Biayanya naik terus seiring arsip bertambah, dan kapasitasnya tidak bisa ditambah tanpa pengeluaran besar di muka.',
      en: 'Large photo and media files from the whole ecosystem piled up on self-hosted server storage. Cost kept climbing as the archive grew, and capacity could not be expanded without a large upfront outlay.',
    },
    solution: {
      id: 'Memindahkan penyimpanan media ke AWS S3 (Flysystem) dan membangun antarmuka Laravel 12 + Inertia + React dengan komponen shadcn/ui untuk mengunggah, menelusuri album, dan mengelola aset. Setiap unggahan diproses lewat queue: konversi ke WebP, watermark, dan crop opsional, dengan level privasi publik, privat, berpassword, atau link-only. Platform lain mengakses lewat REST API v1 ber-API key yang terdokumentasi di OpenAPI/Swagger.',
      en: 'Moved media storage to AWS S3 (Flysystem) and built a Laravel 12 + Inertia + React interface with shadcn/ui components to upload, browse albums, and manage assets. Every upload runs through a queue: WebP conversion, watermarking, and optional cropping, with public, private, password, or link-only privacy levels. Other platforms use an API-key REST API v1 documented in OpenAPI/Swagger.',
    },
    result: {
      id: 'Biaya infrastruktur penyimpanan turun jauh dan kapasitasnya menjadi terukur — bertambah sesuai pemakaian, bukan lewat pembelian peladen baru.',
      en: 'Storage infrastructure cost dropped sharply and capacity became predictable — it grows with usage instead of requiring new server purchases.',
    },
  },
]

export const categories = ['all', 'frontend', 'backend', 'platform']

export const getProject = (slug) => projects.find((p) => p.slug === slug)
