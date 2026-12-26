const WA_NUMBER = '6281376385687';

const TROUBLESHOOT_SERVICES = {
  analog: [
    {
      id: 'analog-diagnosa',
      label: 'Diagnosa & Perbaikan Ringan (Mati/Bergaris/Blur)',
      min: 125000,
      max: 125000,
      unit: 'titik',
      note: 'Cek kamera, adaptor, jalur sinyal & setting dasar'
    },
    {
      id: 'analog-bnc',
      label: 'Ganti Konektor BNC + Jack DC & Perapihan',
      min: 75000,
      max: 125000,
      unit: 'titik',
      note: 'Sudah termasuk konektor BNC & DC berkualitas'
    },
    {
      id: 'analog-kabel',
      label: 'Tarik Ulang Kabel RG59 + Power (Jasa & Terminasi)',
      min: 175000,
      max: 200000,
      unit: 'titik',
      note: 'Belum termasuk material kabel panjang >20m'
    },
    {
      id: 'analog-relokasi',
      label: 'Bongkar Pasang / Relokasi Kamera & Ganti Adaptor',
      min: 175000,
      max: 175000,
      unit: 'titik',
      note: 'Penyesuaian sudut pandang & terminasi ulang'
    },
    {
      id: 'analog-dvr',
      label: 'Setting Ulang DVR, Reset Password & Online HP',
      min: 175000,
      max: 175000,
      unit: 'unit DVR',
      note: 'Konfigurasi P2P cloud ke smartphone Android/iOS'
    },
    {
      id: 'analog-maintenance',
      label: 'Maintenance & Pembersihan Rutin Kamera',
      min: 100000,
      max: 100000,
      unit: 'titik',
      note: 'Pembersihan lensa, cek rekaman HDD & konektor'
    }
  ],
  ipcam: [
    {
      id: 'ip-diagnosa',
      label: 'Diagnosa Jaringan, IP Conflict & Re-adopt NVR',
      min: 150000,
      max: 150000,
      unit: 'titik',
      note: 'Cek PoE port, ping jaringan, reset & adopt ulang'
    },
    {
      id: 'ip-rj45',
      label: 'Crimping Ulang RJ45 Cat6 + Waterproof Boot',
      min: 100000,
      max: 150000,
      unit: 'titik',
      note: 'Sudah termasuk konektor RJ45 Cat6 & tester LAN'
    },
    {
      id: 'ip-kabel',
      label: 'Tarik Ulang Kabel LAN UTP Cat6 + Tes PoE',
      min: 225000,
      max: 250000,
      unit: 'titik',
      note: 'Belum termasuk material kabel panjang >20m'
    },
    {
      id: 'ip-relokasi',
      label: 'Bongkar Pasang / Relokasi IP Cam & Config IP',
      min: 225000,
      max: 225000,
      unit: 'titik',
      note: 'Pemasangan ulang + setting static IP / NVR'
    },
    {
      id: 'ip-nvr',
      label: 'Setting NVR, PoE Switch, Port Forwarding & Online HP',
      min: 225000,
      max: 250000,
      unit: 'sistem',
      note: 'Optimasi bitrate, jadwal rekam & akses mobile'
    },
    {
      id: 'ip-ptz',
      label: 'Troubleshoot PTZ / Firmware Update / Storage NVR',
      min: 250000,
      max: 250000,
      unit: 'titik/unit',
      note: 'Update firmware, cek health HDD & kalibrasi PTZ'
    }
  ]
};

function formatRupiah(amount) {
  return 'Rp ' + amount.toLocaleString('id-ID');
}

function buildWaUrl(message) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Paket CCTV Tab Switcher (Analog vs IP Camera)
  const pkgButtons = document.querySelectorAll('[data-package-tab]');
  const pkgPanels = document.querySelectorAll('[data-package-panel]');

  pkgButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-package-tab');
      pkgButtons.forEach((b) => b.classList.remove('active'));
      pkgPanels.forEach((p) => p.classList.remove('active'));

      btn.classList.add('active');
      const activePanel = document.querySelector(`[data-package-panel="${target}"]`);
      if (activePanel) activePanel.classList.add('active');
    });
  });

  // 3. Troubleshoot Tab Switcher (Analog vs IP Camera)
  const troubleButtons = document.querySelectorAll('[data-trouble-tab]');
  const troublePanels = document.querySelectorAll('[data-trouble-panel]');

  troubleButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-trouble-tab');
      troubleButtons.forEach((b) => b.classList.remove('active'));
      troublePanels.forEach((p) => p.classList.remove('active'));

      btn.classList.add('active');
      const activePanel = document.querySelector(`[data-trouble-panel="${target}"]`);
      if (activePanel) activePanel.classList.add('active');
    });
  });

  // 4. Interactive Troubleshoot Calculator
  const calcSystem = document.getElementById('calcSystem');
  const calcService = document.getElementById('calcService');
  const calcPoints = document.getElementById('calcPoints');
  const calcTotal = document.getElementById('calcTotal');
  const calcDetail = document.getElementById('calcDetail');
  const calcWaBtn = document.getElementById('calcWaBtn');

  function populateServiceOptions(system) {
    if (!calcService) return;
    const services = TROUBLESHOOT_SERVICES[system] || [];
    calcService.innerHTML = '';
    services.forEach((srv) => {
      const opt = document.createElement('option');
      opt.value = srv.id;
      const priceLabel =
        srv.min === srv.max
          ? formatRupiah(srv.min)
          : `${formatRupiah(srv.min)} - ${formatRupiah(srv.max)}`;
      opt.textContent = `${srv.label} (${priceLabel}/${srv.unit})`;
      calcService.appendChild(opt);
    });
  }

  function updateCalculator() {
    if (!calcSystem || !calcService || !calcPoints || !calcTotal || !calcDetail || !calcWaBtn) {
      return;
    }

    const system = calcSystem.value;
    const services = TROUBLESHOOT_SERVICES[system] || [];
    const selected = services.find((s) => s.id === calcService.value) || services[0];
    let points = parseInt(calcPoints.value, 10);
    if (Number.isNaN(points) || points < 1) points = 1;
    if (points > 64) points = 64;

    const minTotal = selected.min * points;
    const maxTotal = selected.max * points;
    const estimateText =
      minTotal === maxTotal
        ? formatRupiah(minTotal)
        : `${formatRupiah(minTotal)} - ${formatRupiah(maxTotal)}`;

    calcTotal.textContent = estimateText;
    const systemName = system === 'analog' ? 'CCTV Analog' : 'IP Camera';
    calcDetail.textContent = `${systemName} • ${points} ${selected.unit} • ${selected.note}`;

    const waMsg =
      `Halo Admin Vektor CCTV, saya ingin pesan Jasa Troubleshoot:\n` +
      `- Sistem: ${systemName}\n` +
      `- Layanan: ${selected.label}\n` +
      `- Jumlah: ${points} ${selected.unit}\n` +
      `- Estimasi di web: ${estimateText}\n` +
      `Mohon info jadwal teknisi. Terima kasih.`;

    calcWaBtn.href = buildWaUrl(waMsg);
  }

  if (calcSystem && calcService && calcPoints) {
    populateServiceOptions(calcSystem.value);
    updateCalculator();

    calcSystem.addEventListener('change', () => {
      populateServiceOptions(calcSystem.value);
      updateCalculator();
    });
    calcService.addEventListener('change', updateCalculator);
    calcPoints.addEventListener('input', updateCalculator);
  }

  // 5. FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-question');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');
      faqItems.forEach((other) => other.classList.remove('active'));
      if (!isOpen) item.classList.add('active');
    });
  });

  // 6. Direct WhatsApp Consultation Form
  const consultForm = document.getElementById('waConsultForm');
  if (consultForm) {
    consultForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nama = document.getElementById('clientName').value.trim();
      const lokasi = document.getElementById('clientLocation').value.trim();
      const layanan = document.getElementById('clientService').value;
      const catatan = document.getElementById('clientNotes').value.trim();

      const msg =
        `Halo Admin Vektor CCTV (081376385687),\n` +
        `Saya ingin konsultasi / pemesanan layanan:\n` +
        `- Nama: ${nama || '-'}\n` +
        `- Lokasi/Area: ${lokasi || '-'}\n` +
        `- Kebutuhan: ${layanan}\n` +
        `- Catatan: ${catatan || 'Mohon info detail harga dan jadwal survey/teknisi.'}`;

      window.open(buildWaUrl(msg), '_blank', 'noopener,noreferrer');
    });
  }
});
