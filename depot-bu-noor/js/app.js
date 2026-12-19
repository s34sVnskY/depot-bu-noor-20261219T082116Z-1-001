/* Depot Bu Noor — logika situs (tanpa framework, jalan langsung di Live Server) */

/* ====== KONFIGURASI — ubah di sini ====== */
const CONFIG = {
    waNumber: "6281338019163", // nomor WhatsApp penjual (format internasional tanpa +)
    simulasiBayarDetik: 8, // demo: pembayaran "terdeteksi" setelah N detik. Isi 0 untuk mematikan.
    promoSekali: true, // layar sambutan promo hanya tampil sekali per sesi
};

/* ====== DATA MENU — tambahkan menu baru di sini ====== */
const MENU = [{
        id: "sup-ikan-laut",
        nama: "Sup Ikan Laut",
        kategori: "makanan",
        harga: 20000,
        warna: "#bdbdbd",
        ringkas: "Sup ikan tuna, potongan timun",
        deskripsi: "Sup ikan tuna bumbu basa genep dengan potongan timun.",
        img: "assets/img/sup-ikan-laut.jpeg"
    },
    {
        id: "ikan-goreng",
        nama: "Ikan Goreng",
        kategori: "makanan",
        harga: 22000,
        warna: "#bdbdbd",
        ringkas: "ikan goreng, sambal lalapan",
        deskripsi: "Ikan laut goreng yang disajikan dengan sambal lalapan.",
        img: "assets/img/ikan-goreng.jpeg"
    },
    {
        id: "cumi-bombay",
        nama: "Cumi Bombay",
        kategori: "makanan",
        harga: 27000,
        warna: "#bdbdbd",
        ringkas: "Cumi crispy, bawang bombay tumis",
        deskripsi: "Cumi goreng tepung dengan bumbu khas Depot bu Nur.",
        img: "assets/img/cumi-bombay.jpeg"
    },
    {
        id: "udang-bombay",
        nama: "Udang Bombay",
        kategori: "makanan",
        harga: 27000,
        warna: "#bdbdbd",
        ringkas: "Udang crispy, bawang bombay tumis",
        deskripsi: "Udang goreng tepung dengan bumbu khas Depot bu Nur.",
        img: "assets/img/udang-bombay.jpeg"
    },
    {
        id: "cumi-sune-cekuh",
        nama: "Cumi Sune Cekuh",
        kategori: "makanan",
        harga: 27000,
        warna: "#bdbdbd",
        ringkas: "Cumi dengan bumbu sune cekuh",
        deskripsi: "Cumi goreng tepung dengan bumbu sune cekuh (bawang putih & kunyit).",
        img: "assets/img/cumi-sune-cekuh.jpeg"
    },
    {
        id: "udang-sune-cekuh",
        nama: "Udang Sune Cekuh",
        kategori: "makanan",
        harga: 27000,
        warna: "#bdbdbd",
        ringkas: "Udang dengan bumbu sune cekuh",
        deskripsi: "Udang goreng tepung dengan bumbu sune cekuh (bawang putih & kunyit).",
        img: "assets/img/udang-sune-cekuh.jpeg"
    },
    {
        id: "ayam-kecap",
        nama: "Ayam Kecap",
        kategori: "makanan",
        harga: 25000,
        warna: "#bdbdbd",
        ringkas: "Ayam goreng bumbu kecap",
        deskripsi: "Ayam goreng dengan saos bumbu kecap.",
        img: "assets/img/ayam-kecap.jpeg"
    },
    {
        id: "capcay-ayam",
        nama: "Capcay Ayam",
        kategori: "makanan",
        harga: 17000,
        warna: "#bdbdbd",
        ringkas: "Capcay dengan potongan daging ayam",
        deskripsi: "Capcay (sawi, tomat, wortel, baby corn, jamur kuping) dengan potongan daging ayam.",
        img: "assets/img/capcay-ayam.jpeg"
    },
    {
        id: "capcay-seafood",
        nama: "Capcay Seafood",
        kategori: "makanan",
        harga: 22000,
        warna: "#bdbdbd",
        ringkas: "Capcay dengan topping seafood",
        deskripsi: "Capcay (sawi, tomat, wortel, baby corn, jamur kuping) dengan daging cumi dan udang.",
        img: "assets/img/capcay-seafood.jpeg"
    },
    {
        id: "cah-kangkung-ayam",
        nama: "Cah Kangkung Ayam",
        kategori: "makanan",
        harga: 12000,
        warna: "#bdbdbd",
        ringkas: "kangkung tumis dengan potongan daging ayam",
        deskripsi: "Kangkung ditumis dengan bawang putih dan potongan daging ayam.",
        img: "assets/img/cah-kangkung-ayam.jpeg"
    },
    {
        id: "cah-kangkung-seafood",
        nama: "Cah Kangkung Seafood",
        kategori: "makanan",
        harga: 20000,
        warna: "#bdbdbd",
        ringkas: "kangkung tumis dengan potongan daging udang",
        deskripsi: "Kangkung ditumis dengan bawang putih dan potongan daging udang.",
        img: "assets/img/cah-kangkung-seafood.jpeg"
    },
    {
        id: "lalapan-ayam",
        nama: "Lalapan Ayam",
        kategori: "makanan",
        harga: 17000,
        warna: "#bdbdbd",
        ringkas: "Ayam goreng lalapan, potongan timun & tomat, daun kemangi, selada, dan sambal lalapan.",
        deskripsi: "Ayam goreng lalapan yang disajikan dengan potongan timun & tomat, daun kemangi, selada, dan sambal lalapan.",
        img: "assets/img/lalapan-ayam.jpeg"
    },
    {
        id: "bakso-ayam",
        nama: "Bakso Ayam",
        kategori: "makanan",
        harga: 10000,
        warna: "#bdbdbd",
        ringkas: "Bakso ayam, mie kuning, pangsit goreng, dan tahu rebus.",
        deskripsi: "Bakso ayam dengan mie kuning, pangsit goreng, dan tahu rebus.",
        img: "assets/img/bakso-ayam.jpeg"
    },
    {
        id: "nasi-goreng",
        nama: "Nasi Goreng",
        kategori: "makanan",
        harga: 18000,
        warna: "#bdbdbd",
        ringkas: "Nasi goreng bumbu merah, potongan timun & tomat, ayam suwir.",
        deskripsi: "Nasi goreng bumbu merah dengan potongan timun & tomat serta suwiran ayam.",
        img: "assets/img/nasi-goreng.jpeg"
    },
    {
        id: "nasi-putih",
        nama: "Nasi Putih",
        kategori: "makanan",
        harga: 5000,
        warna: "#bdbdbd",
        ringkas: "Nasi putih.",
        deskripsi: "Nasi putih hangat.",
        img: "assets/img/nasi-putih.jpeg"
    },
    {
        id: "es-teh",
        nama: "Es Teh",
        kategori: "minuman",
        harga: 5000,
        warna: "#bdbdbd",
        ringkas: "Es teh.",
        deskripsi: "Teh dengan es batu.",
        img: "assets/img/es-teh.jpeg"
    },
    {
        id: "teh-panas",
        nama: "Teh Panas",
        kategori: "minuman",
        harga: 5000,
        warna: "#bdbdbd",
        ringkas: "Teh hangat.",
        deskripsi: "Teh hangat.",
        img: "assets/img/teh-panas.jpeg"
    },
    {
        id: "es-jeruk",
        nama: "Es Jeruk",
        kategori: "minuman",
        harga: 10000,
        warna: "#bdbdbd",
        ringkas: "Es jeruk peras",
        deskripsi: "Jeruk peras dengan es batu.",
        img: "assets/img/es-jeruk.jpeg"
    },
    {
        id: "jeruk-panas",
        nama: "Jeruk Panas",
        kategori: "minuman",
        harga: 10000,
        warna: "#bdbdbd",
        ringkas: "Jeruk hangat.",
        deskripsi: "Jeruk peras hangat.",
        img: "assets/img/jeruk-panas.jpeg"
    },
    {
        id: "kopi",
        nama: "Kopi",
        kategori: "minuman",
        harga: 5000,
        warna: "#bdbdbd",
        ringkas: "Kopi hitam.",
        deskripsi: "Kopi hitam.",
        img: "assets/img/kopi.jpeg"
    },
    {
        id: "es-good-day",
        nama: "Es Good Day",
        kategori: "minuman",
        harga: 10000,
        warna: "#bdbdbd",
        ringkas: "Es good day.",
        deskripsi: "Good day sachet dengan es batu.",
        img: "assets/img/es-good-day.jpeg"
    },
    {
        id: "es-nutrisari",
        nama: "Es Nutrisari",
        kategori: "minuman",
        harga: 5000,
        warna: "#bdbdbd",
        ringkas: "Es nutrisari.",
        deskripsi: "Nutrisari sachet dengan es batu.",
        img: "assets/img/es-nutrisari.jpeg"
    },

];

/* ====== Util ====== */
const rp = (n) => "Rp" + n.toLocaleString("id-ID");
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const cari = (id) => MENU.find((m) => m.id === id);

/* ====== Keranjang (localStorage) ====== */
const Keranjang = {
    ambil() { try { return JSON.parse(localStorage.getItem("dbn_cart")) || {}; } catch { return {}; } },
    simpan(c) {
        try { localStorage.setItem("dbn_cart", JSON.stringify(c)); } catch {}
        Keranjang.badge();
    },
    tambah(id, n = 1) {
        const c = this.ambil();
        c[id] = (c[id] || 0) + n;
        if (c[id] <= 0) delete c[id];
        this.simpan(c);
    },
    kosongkan() { this.simpan({}); },
    baris() { const c = this.ambil(); return Object.entries(c).map(([id, qty]) => ({...cari(id), qty })).filter((x) => x.id); },
    total() { return this.baris().reduce((t, b) => t + b.harga * b.qty, 0); },
    jumlah() { return this.baris().reduce((t, b) => t + b.qty, 0); },
    badge() {
        const el = $("#badge");
        if (el) {
            const n = this.jumlah();
            el.textContent = n || "";
            el.dataset.n = n;
        }
    },
};

function toast(pesan) {
    let t = $(".toast");
    if (!t) {
        t = document.createElement("div");
        t.className = "toast";
        document.body.append(t);
    }
    t.textContent = pesan;
    t.classList.add("tampil");
    clearTimeout(t._t);
    t._t = setTimeout(() => t.classList.remove("tampil"), 1800);
}

/* ====== Layout bersama: navigasi & footer ====== */
function pasangLayout() {
    const hal = document.body.dataset.page;
    const nav = document.createElement("header");
    nav.className = "nav";
    nav.innerHTML = `
    <div class="nav__in">
      <a class="brand" href="index.html"><b>DEPOT BU NOOR</b><small>Dapur • Keluarga</small></a>
      <nav class="nav__links" id="links">
        <a href="menu.html" class="${["menu", "detail"].includes(hal) ? "aktif" : ""}">Menu</a>
        <a href="tentang.html" class="${hal === "tentang" ? "aktif" : ""}">Tentang</a>
      </nav>
      <a class="cart-btn" href="keranjang.html" aria-label="Keranjang">B<span id="badge"></span></a>
      <button class="burger" id="burger" aria-label="Buka menu">☰</button>
    </div>`;
    document.body.prepend(nav);

    const foot = document.createElement("footer");
    foot.className = "foot";
    foot.innerHTML = `
    <div class="foot__in">
      <span>© ${new Date().getFullYear()} Depot Rasa · Dimasak dengan sepenuh hati</span>
      <nav><a href="#">Instagram</a><a href="https://wa.me/${CONFIG.waNumber}" target="_blank" rel="noopener">WhatsApp</a><a href="#">TikTok</a></nav>
    </div>`;
    document.body.append(foot);

    $("#burger").addEventListener("click", () => $("#links").classList.toggle("buka"));
    Keranjang.badge();
}

/* ====== Halaman ====== */
const Halaman = {
        beranda() {
            // layar sambutan promo (desain mobile "00 — Sambutan Promo")
            const sudah = sessionStorage.getItem("dbn_promo");
            if (CONFIG.promoSekali && sudah) return;
            const p = document.createElement("div");
            p.className = "promo";
            p.innerHTML = `
              <button class="promo__tutup" aria-label="Tutup">×</button>
              <div class="promo__atas">
                <p class="script">Depot Bu Noor</p>
                <h2 class="promo__judul">MASAKAN<br><span>RUMAH</span></h2>
                <p class="promo__sub">Segar · Hangat · Setiap hari</p>
                <a class="btn btn--oranye" href="menu.html">Pesan sekarang</a>
                <p class="promo__note">Pesanan dikirim lewat WhatsApp penjual</p>
              </div> 
              <img class="promo__foto" src="assets/img/hidangan.webp" alt="Aneka hidangan">
              
      <button class="promo__tutup" aria-label="Tutup">×</button>
      <div class="promo__atas">
        <p class="script">Depot Bu Noor</p>
        <h2>Rasa rumahan,<br>promo spesial hari ini.</h2>
        <p>Pesan seafood segar dan menu keluarga favorit, dimasak hangat setiap hari.</p>
        <a class="btn btn--emas" href="menu.html">Lihat menu →</a>
      </div>
      <img class="promo__foto" src="assets/img/hidangan.webp" alt="Aneka hidangan seafood">`;
            document.body.append(p);
            const tutup = () => { p.classList.remove("tampil"); try { sessionStorage.setItem("dbn_promo", "1"); } catch {} };
            p.querySelector(".promo__tutup").addEventListener("click", tutup);
            p.querySelector(".btn").addEventListener("click", tutup);
            // tampil otomatis hanya di layar kecil (ponsel)
            if (matchMedia("(max-width: 800px)").matches) p.classList.add("tampil");
        },

        menu() {
            const grid = $("#grid");
            let kat = "semua";
            const render = () => {
                    grid.innerHTML = MENU.filter((m) => kat === "semua" || m.kategori === kat).map((m) => `
        <article class="kartu">
          <div class="bulat" style="background:${m.warna}">${m.img ? `<img src="${m.img}" alt="${m.nama}">` : ""}</div>
          <div>
            <div class="kartu__atas"><h3>${m.nama}</h3><span class="harga">${rp(m.harga)}</span></div>
            <p>${m.ringkas}</p>
            <div class="kartu__aksi">
              <a class="link-kecil" href="detail.html?id=${m.id}">Lihat detail →</a>
              <button class="mini" data-add="${m.id}">+ Pesan</button>
            </div>
          </div>
        </article>`).join("");
    };
    $$(".chip").forEach((c) => c.addEventListener("click", () => {
      $$(".chip").forEach((x) => x.classList.remove("aktif")); c.classList.add("aktif");
      kat = c.dataset.kat; render();
    }));
    grid.addEventListener("click", (e) => {
      const b = e.target.closest("[data-add]"); if (!b) return;
      Keranjang.tambah(b.dataset.add); toast(cari(b.dataset.add).nama + " ditambahkan");
    });
    render();
  },

  detail() {
  const m = cari(new URLSearchParams(location.search).get("id")) || MENU[0];
  document.title = m.nama + " — Depot Bu Noor";

  // Tombol dipasang paling awal, supaya tetap bisa ditekan
  const add = $("#d-add");
  if (add) add.addEventListener("click", () => { Keranjang.tambah(m.id); toast("Ditambahkan ke pesanan"); });

  // Isi teks hanya jika elemennya ada di detail.html
  const isi = (sel, teks) => { const el = $(sel); if (el) el.textContent = teks; };
  const foto = $("#d-foto");
  if (foto) {
    foto.style.background = m.warna;
    if (m.img) foto.innerHTML = `<img src="${m.img}" alt="${m.nama}">`;
  }
  isi("#d-tag", m.tag);
  isi("#d-nama", m.nama);
  isi("#d-harga", rp(m.harga));
  isi("#d-desk", m.deskripsi);
  isi("#d-pedas", m.pedas);
  isi("#d-waktu", m.waktu);
},

  keranjang() {
    const isi = $("#isi");
    const render = () => {
      const bs = Keranjang.baris();
      if (!bs.length) {
        isi.innerHTML = `<div class="kosong"><p>Keranjangmu masih kosong.</p><a class="btn btn--hijau" href="menu.html">Lihat menu →</a></div>`;
        return;
      }
      isi.innerHTML = bs.map((b) => `
        <div class="baris">
          <div class="bulat" style="background:${b.warna}">${b.img ? `<img src="${b.img}" alt="">` : ""}</div>
          <div><h3>${b.nama}</h3><span class="harga">${rp(b.harga)}</span></div>
          <div class="qty"><button data-d="-1" data-id="${b.id}" aria-label="Kurangi">−</button><span>${b.qty}</span><button data-d="1" data-id="${b.id}" aria-label="Tambah">+</button></div>
        </div>`).join("") + `
        <div class="total"><span>Total</span><b>${rp(Keranjang.total())}</b></div>
        <a class="btn btn--hijau btn--blok" id="wa" href="#" target="_blank" rel="noopener">Pesan via WhatsApp →</a>
        <a class="btn btn--emas btn--blok" href="pembayaran.html">Bayar dengan QRIS →</a>
        <p class="catatan">Pesanan dikirim ke WhatsApp penjual. Kode QRIS akan diberikan di langkah pembayaran.</p>`;
      const teks = "Halo Depot Bu Noor, saya mau pesan:\n" + bs.map((b) => `- ${b.qty}× ${b.nama} (${rp(b.harga * b.qty)})`).join("\n") + `\nTotal: ${rp(Keranjang.total())}`;
      $("#wa").href = `https://wa.me/${CONFIG.waNumber}?text=${encodeURIComponent(teks)}`;
    };
    isi.addEventListener("click", (e) => {
      const b = e.target.closest("[data-d]"); if (!b) return;
      Keranjang.tambah(b.dataset.id, +b.dataset.d); render();
    });
    render();
  },

  pembayaran() {
    const bs = Keranjang.baris();
    if (!bs.length) { location.replace("keranjang.html"); return; }
    let idp; try { idp = sessionStorage.getItem("dbn_order"); } catch {}
    if (!idp) { idp = "DR-" + new Date().toISOString().slice(2, 7).replace("-", "") + "-" + String(Math.floor(Math.random() * 900) + 100); try { sessionStorage.setItem("dbn_order", idp); } catch {} }
    const batas = new Date(Date.now() + 15 * 60000);
    $("#p-total").textContent = rp(Keranjang.total()); $("#p-total2").textContent = rp(Keranjang.total());
    $("#p-id").textContent = idp;
    $("#p-batas").textContent = "Hari ini, " + batas.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }).replace(":", ".");
    $("#p-items").innerHTML = bs.map((b) => `<div class="item"><b>${b.nama}</b><span>${b.qty} × ${rp(b.harga)}</span></div>`).join("");
    gambarQR($("#qr-canvas"), idp);
    if (CONFIG.simulasiBayarDetik > 0) {
      setTimeout(() => { location.href = "berhasil.html"; }, CONFIG.simulasiBayarDetik * 1000);
    }
  },

  berhasil() {
    let idp; try { idp = sessionStorage.getItem("dbn_order"); } catch {}
    const bs = Keranjang.baris(); const tot = Keranjang.total();
    $("#p-id").textContent = idp || "DR-0000-000";
    $("#p-total").textContent = rp(tot); $("#p-total2").textContent = rp(tot);
    $("#p-items").innerHTML = bs.map((b) => `<div class="item"><b>${b.nama}</b><span>${b.qty} × ${rp(b.harga)}</span></div>`).join("");
    $("#s-ket").textContent = `Lunas · Pesanan ${idp || ""} sedang diproses`;
    Keranjang.kosongkan(); try { sessionStorage.removeItem("dbn_order"); } catch {}
  },
};

/* QR PROTOTIPE — pola acak dari ID pesanan, BUKAN kode QRIS asli.
   Ganti elemen #qr-canvas dengan <img src="qris-asli.png"> dari penyedia pembayaran Anda. */
function gambarQR(canvas, seed) {
  const N = 27, S = 10; canvas.width = canvas.height = N * S;
  const g = canvas.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, N * S, N * S); g.fillStyle = "#050806";
  let h = 0; for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const rnd = () => ((h = (h * 1664525 + 1013904223) >>> 0) / 2 ** 32);
  const finder = (x, y) => { g.fillRect(x * S, y * S, 7 * S, 7 * S); g.fillStyle = "#fff"; g.fillRect((x + 1) * S, (y + 1) * S, 5 * S, 5 * S); g.fillStyle = "#050806"; g.fillRect((x + 2) * S, (y + 2) * S, 3 * S, 3 * S); };
  const dalamFinder = (x, y) => (x < 8 && y < 8) || (x >= N - 8 && y < 8) || (x < 8 && y >= N - 8);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!dalamFinder(x, y) && rnd() > 0.5) g.fillRect(x * S, y * S, S, S);
  finder(0, 0); finder(N - 7, 0); finder(0, N - 7);
}

document.addEventListener("DOMContentLoaded", () => {
  pasangLayout();
  const h = Halaman[document.body.dataset.page]; if (h) h();
});