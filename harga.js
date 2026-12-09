// Pusat Data Harga Vektor Infra Secure
// Edit file ini di GitHub jika ada perubahan harga.
window.VEKTOR_HARGA = {
  brand: {
    name: "Vektor Infra Secure",
    tagline: "Jasa Pasang CCTV & Infrastruktur Jaringan IT",
    wa: "0813-7638-5687",
    waLink: "6281376385687",
    web: "https://vektorcctv.my.id",
    logo: "1000335317.jpg"
  },
  cctvRanges: {
    dvr: {
      4:  { standar: [2500000, 3500000],  premium: [3600000, 4800000],  label: "4 Kamera Analog HD + DVR 4CH + HDD 500GB + 50m Kabel" },
      8:  { standar: [5700000, 7400000],  premium: [7500000, 9500000],  label: "8 Kamera Analog HD + DVR 8CH + HDD 1TB + 100m Kabel" },
      16: { standar: [10500000, 13200000], premium: [13500000, 16500000], label: "16 Kamera Analog HD + DVR 16CH + HDD 2TB + 150m Kabel" },
      32: { standar: [19000000, 26000000], premium: [27000000, 35000000], label: "20-32 Kamera Analog HD + DVR 32CH + HDD 4TB + Kabel Proyek" }
    },
    nvr: {
      4:  { standar: [5800000, 7000000],  premium: [7100000, 8500000],  label: "4 IP Camera PoE + NVR 4CH + HDD 1TB + Kabel Cat6" },
      8:  { standar: [11500000, 13500000], premium: [13800000, 16000000], label: "8 IP Camera PoE + NVR 8CH + HDD 2TB + Switch PoE" },
      16: { standar: [19500000, 24500000], premium: [25000000, 30000000], label: "16 IP Camera PoE + NVR 16CH + HDD 4TB + Switch PoE" },
      32: { standar: [28000000, 40000000], premium: [41000000, 55000000], label: "22-32 IP Camera PoE + NVR 32CH + HDD 4-8TB + Switch PoE" }
    }
  },
  extras: {
    coaxial: { label: "Tambahan Kabel Coaxial RG59 + Power", unit: "m", price: 5500 },
    lan:     { label: "Tambahan Kabel LAN Cat6", unit: "m", price: 6500 },
    conduit: { label: "Pipa Conduit + Klem", unit: "m", price: 18000 },
    outdoor: { label: "Upgrade Kamera Outdoor", unit: "unit", price: 50000 },
    jasa:    { label: "Jasa Pasang Titik Lepas", unit: "titik", price: 300000 }
  },
  netServices: {
    lan:      { label: "Instalasi Tarikan LAN / WiFi", unit: "titik", min: 250000, max: 400000 },
    mikrotik: { label: "Setting Router MikroTik & Manajemen Bandwidth", unit: "unit", min: 350000, max: 750000 },
    rack:     { label: "Penataan Rack Server, Switch & Patch Panel", unit: "rak", min: 500000, max: 1200000 },
    fo:       { label: "Penarikan Fiber Optik / Akses Kontrol Pintu", unit: "titik", min: 450000, max: 950000 }
  }
};
                      
