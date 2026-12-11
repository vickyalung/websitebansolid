import { useState, useEffect, useCallback } from 'react';

// =========================================================================
// KONFIGURASI SUPABASE & REKENING BANK PERUSAHAAN
// Tempel Project URL & Anon Public Key dari Dashboard Supabase Anda di sini
// =========================================================================
const SUPABASE_URL = 'https://YOUR_PROJECT_ID.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';

const WHATSAPP_NUMBER = '6281234567890';

// =========================================================================
// PENGATURAN LOGO RESMI FORKTIRE INDUSTRIAL PRO (HEADER & FOOTER)
// Logo utama dirender dalam format vektor SVG presisi tinggi sesuai identitas
// merek Anda. Jika ingin mengganti dengan file gambar eksternal, isi URL-nya
// pada CUSTOM_LOGO_URL (misal: '/logo.png').
// =========================================================================
const CUSTOM_LOGO_URL = 'public/logo.png';

const DEFAULT_SVG_LOGO =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 84" fill="none">
      <path d="M8 8 H74 L60 22 H22 V35 H52 L38 49 H22 V62 L8 76 Z" fill="#D9232E"/>
      <path d="M74 20 L60 34 V62 H34 L20 76 H74 Z" fill="#0B2545"/>
      <text x="88" y="47" fill="#0B2545" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="36" letter-spacing="-0.5">FORKTIRE</text>
      <text x="89" y="68" fill="#D9232E" font-family="Arial, sans-serif" font-weight="800" font-size="13.5" letter-spacing="4.2">INDUSTRIAL PRO</text>
    </svg>`
  );

// Komponen Logo Resmi FORKTIRE INDUSTRIAL PRO (Adaptif untuk Header Terang & Footer Gelap)
function ForktireLogo({ variant = 'header', className = 'h-11 sm:h-12 w-auto' }) {
  if (CUSTOM_LOGO_URL) {
    return (
      <img
        src={CUSTOM_LOGO_URL}
        alt="FORKTIRE INDUSTRIAL PRO"
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = DEFAULT_SVG_LOGO;
        }}
        className={`${className} object-contain`}
      />
    );
  }

  const isFooter = variant === 'footer';
  const primaryColor = isFooter ? '#FFFFFF' : '#0B2545';
  const accentRed = isFooter ? '#F43F5E' : '#D9232E';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 320 84"
      fill="none"
      role="img"
      aria-label="FORKTIRE INDUSTRIAL PRO"
      className={`${className} select-none`}
    >
      {/* Emblem Geometris Merah (Monogram F Interlocking) */}
      <path d="M8 8 H74 L60 22 H22 V35 H52 L38 49 H22 V62 L8 76 Z" fill={accentRed} />
      {/* Emblem Geometris Biru Navy / Putih (Bracket Interlocking) */}
      <path d="M74 20 L60 34 V62 H34 L20 76 H74 Z" fill={primaryColor} />
      {/* Wordmark Utama: FORKTIRE */}
      <text
        x="88"
        y="47"
        fill={primaryColor}
        fontFamily="'Plus Jakarta Sans', 'Arial Black', sans-serif"
        fontWeight="900"
        fontSize="36"
        letterSpacing="-0.5"
      >
        FORKTIRE
      </text>
      {/* Sub-label: INDUSTRIAL PRO */}
      <text
        x="89"
        y="68"
        fill={accentRed}
        fontFamily="'Plus Jakarta Sans', Arial, sans-serif"
        fontWeight="800"
        fontSize="13.5"
        letterSpacing="4.2"
      >
        INDUSTRIAL PRO
      </text>
    </svg>
  );
}

const BANK_ACCOUNTS = {
  BCA: {
    bankName: 'Bank Central Asia (BCA)',
    shortName: 'BCA',
    accountNumber: '5420-8891-23',
    accountHolder: 'PT FORKTIRE MOBILITAS INDUSTRI',
    branch: 'KCU Sudirman Jakarta'
  },
  Mandiri: {
    bankName: 'Bank Mandiri',
    shortName: 'Mandiri',
    accountNumber: '124-00-0987654-3',
    accountHolder: 'PT FORKTIRE MOBILITAS INDUSTRI',
    branch: 'KC Jakarta Gatot Subroto'
  }
};

const FALLBACK_IMG = 'https://placehold.co/900x650/0B2545/FFFFFF?text=FORKTIRE+PRO+INDUSTRIAL';

// =========================================================================
// PENGATURAN GAMBAR BENTO GRID BAN FORKLIFT (HALAMAN BERANDA)
// Cara menggunakan gambar yang sudah Anda siapkan:
// 1. Simpan 8 file gambar Anda ke folder "public/images/bento/" dengan nama:
//    bento-1.jpg s/d bento-8.jpg (atau ubah nilai 'src' di bawah sesuai
//    path file lokal, hasil import gambar, maupun URL gambar Anda).
// 2. Jika file lokal belum tersedia, sistem otomatis menampilkan 'fallback'.
// =========================================================================
const BENTO_GRID_IMAGES = {
  // Kotak 1 (Kiri Atas - Latar Kartu Statement)
  card0Statement: {
    src: '/images/bento/bento-1.jpg',
    fallback: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80'
  },
  // Kotak 2 (Tengah Atas - Solidace Pro-E)
  card1: {
    src: '/images/bento/bento-2.jpg',
    fallback: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=1200&q=80'
  },
  // Kotak 3 (Kiri Tengah Lebar - DynaLift LPG-Max)
  card2: {
    src: '/asset-img/imaga2.jpeg',
    fallback: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80'
  },
  // Kotak 4 (Kanan Besar 2x2 - CleanFloor Non-Marking)
  card3Featured: {
    src: '/asset-img/imaga1.jpeg',
    fallback: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80'
  },
  // Kotak 5 (Baris Bawah 1 - Press-On Cushion V)
  card4: {
    src: '/asset-img/imaga3.jpeg',
    fallback: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80'
  },
  // Kotak 6 (Baris Bawah 2 - GripMaster Diesel-X)
  card5: {
    src: '/asset-img/imaga4.jpeg',
    fallback: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80'
  },
  // Kotak 7 (Baris Bawah 3 - EcoCycle Green-X)
  card6: {
    src: '/asset-img/imaga5.jpeg',
    fallback: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1200&q=80'
  },
  // Kotak 8 (Baris Bawah 4 - HeavyPort Solid HD)
  card7: {
    src: '/asset-img/imaga6.jpeg',
    fallback: '/asset-img/imaga6.jpeg'
  }
};

function resolveBentoImage(slot) {
  if (!slot) return { src: FALLBACK_IMG, fallback: FALLBACK_IMG };
  if (typeof slot === 'string') return { src: slot, fallback: FALLBACK_IMG };
  return {
    src: slot.src || slot.fallback || FALLBACK_IMG,
    fallback: slot.fallback || FALLBACK_IMG
  };
}

function handleBentoImgError(e, fallbackUrl) {
  const imgEl = e.currentTarget;
  if (fallbackUrl && imgEl.dataset.fallbackApplied !== 'true') {
    imgEl.dataset.fallbackApplied = 'true';
    imgEl.src = fallbackUrl;
  } else {
    imgEl.onerror = null;
    imgEl.src = FALLBACK_IMG;
  }
}

// =========================================================================
// PENGATURAN GAMBAR UNTUK SEMUA 24 PRODUK BAN FORKLIFT
// Cara Mengganti Gambar Produk Ban Anda:
// 1. Simpan foto ban Anda ke folder "public/tires/" (misal: public/tires/solidace.jpg)
//    lalu ganti URL di bawah menjadi '/tires/solidace.jpg'
// =========================================================================
const PRODUCT_IMAGES = {
  'solidace-pro-e': {
    main: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=1200&q=80',
    gallery2: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80',
    gallery3: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80',
    tread: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=600&q=80'
  },
  'dynalift-lpg-max': {
    main: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    gallery2: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=1200&q=80',
    gallery3: 'https://images.unsplash.com/photo-1565891741441-64926e441838?auto=format&fit=crop&w=1200&q=80',
    tread: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80'
  },
  'cleanfloor-nm-white': {
    main: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80',
    gallery2: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
    gallery3: 'https://images.unsplash.com/photo-1565891741441-64926e441838?auto=format&fit=crop&w=1200&q=80',
    tread: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=600&q=80'
  },
  'presson-cushion-v': {
    main: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80',
    gallery2: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80',
    gallery3: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=1200&q=80',
    tread: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=600&q=80'
  },
  'gripmaster-diesel-x': {
    main: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80',
    gallery2: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1200&q=80',
    gallery3: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=1200&q=80',
    tread: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=600&q=80'
  },
  'ecocycle-retread-pro': {
    main: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1200&q=80',
    gallery2: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    gallery3: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=1200&q=80',
    tread: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=600&q=80'
  },
  'heavyport-solid-hd': {
    main: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1200&q=80',
    gallery2: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80',
    gallery3: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=1200&q=80',
    tread: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=600&q=80'
  },
  'voltglide-e-compact': {
    main: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=1200&q=80',
    gallery2: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80',
    gallery3: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80',
    tread: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=600&q=80'
  },
  'thermacore-lpg-350': {
    main: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    gallery2: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=1200&q=80',
    gallery3: 'https://images.unsplash.com/photo-1565891741441-64926e441838?auto=format&fit=crop&w=1200&q=80',
    tread: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80'
  },
  'steellug-diesel-900': {
    main: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80',
    gallery2: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1200&q=80',
    gallery3: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=1200&q=80',
    tread: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=600&q=80'
  },
  'puresilica-nm-plus': {
    main: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80',
    gallery2: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
    gallery3: 'https://images.unsplash.com/photo-1565891741441-64926e441838?auto=format&fit=crop&w=1200&q=80',
    tread: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=600&q=80'
  },
  'airforce-pnm-14pr': {
    main: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80',
    gallery2: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1200&q=80',
    gallery3: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=1200&q=80',
    tread: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=600&q=80'
  },
  'cushionband-smooth-s': {
    main: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80',
    gallery2: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80',
    gallery3: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=1200&q=80',
    tread: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=600&q=80'
  },
  'cushionband-trax-g': {
    main: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80',
    gallery2: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80',
    gallery3: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=1200&q=80',
    tread: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=600&q=80'
  },
  'megacargo-pnm-16pr': {
    main: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80',
    gallery2: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1200&q=80',
    gallery3: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=1200&q=80',
    tread: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=600&q=80'
  },
  'hybriddrive-allfuel': {
    main: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    gallery2: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=1200&q=80',
    gallery3: 'https://images.unsplash.com/photo-1565891741441-64926e441838?auto=format&fit=crop&w=1200&q=80',
    tread: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80'
  },
  'cleanroom-nm-heavy': {
    main: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80',
    gallery2: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
    gallery3: 'https://images.unsplash.com/photo-1565891741441-64926e441838?auto=format&fit=crop&w=1200&q=80',
    tread: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=600&q=80'
  },
  'portmaster-radial-x': {
    main: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80',
    gallery2: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1200&q=80',
    gallery3: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=1200&q=80',
    tread: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=600&q=80'
  },
  'ecotread-reclaim-2': {
    main: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1200&q=80',
    gallery2: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    gallery3: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=1200&q=80',
    tread: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=600&q=80'
  },
  'maxload-solid-300': {
    main: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=1200&q=80',
    gallery2: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80',
    gallery3: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80',
    tread: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=600&q=80'
  },
  'antistatic-presson-pro': {
    main: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80',
    gallery2: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80',
    gallery3: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=1200&q=80',
    tread: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=600&q=80'
  },
  'coldchain-nm-arctic': {
    main: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80',
    gallery2: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
    gallery3: 'https://images.unsplash.com/photo-1565891741441-64926e441838?auto=format&fit=crop&w=1200&q=80',
    tread: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=600&q=80'
  },
  'quicksnap-easyfit-e': {
    main: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=1200&q=80',
    gallery2: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80',
    gallery3: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80',
    tread: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=600&q=80'
  },
  'titanhaul-diesel-1200': {
    main: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80',
    gallery2: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1200&q=80',
    gallery3: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=1200&q=80',
    tread: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=600&q=80'
  }
};

function getImagesForProduct(productId, categoryLabel = 'Ban Forklift') {
  const cfg = PRODUCT_IMAGES[productId] || {
    main: FALLBACK_IMG,
    gallery2: FALLBACK_IMG,
    gallery3: FALLBACK_IMG,
    tread: FALLBACK_IMG
  };
  return [
    { url: cfg.main, label: `Tampilan Utama ${categoryLabel}` },
    { url: cfg.gallery2, label: `Aplikasi Operasional ${categoryLabel}` },
    { url: cfg.gallery3, label: `Detail Konstruksi ${categoryLabel}` }
  ];
}

// =========================================================================
// HELPER HARGA BAN PER UKURAN & FORMAT RUPIAH
// =========================================================================
const SIZE_BASE_PRICES = {
  '16x6-8': 1450000,
  '16x6-10.5': 1650000,
  '18x7-8': 1750000,
  '6.00-9': 1950000,
  '6.50-10': 2350000,
  '7.00-12': 3150000,
  '21x7-15': 3350000,
  '22x9-16': 3650000,
  '28x9-15': 4150000,
  '8.25-15': 5250000,
  '300-15': 6450000,
  '10.00-20': 7950000,
  '12.00-20': 9850000
};

function buildSizePricesForProduct(product, seriesIndex = 0) {
  const categoryAdjustment =
    product.category === 'Non-Marking'
      ? 350000
      : product.category === 'Press-On'
      ? 200000
      : product.category === 'Pneumatic'
      ? -150000
      : 0;
  const seriesAdjustment = (seriesIndex % 5) * 50000;
  const priceMap = {};

  (product.sizes || []).forEach((sz) => {
    const base = SIZE_BASE_PRICES[sz] || 2500000;
    priceMap[sz] = Math.max(1250000, base + categoryAdjustment + seriesAdjustment);
  });

  return priceMap;
}

function getProductPrice(product, size) {
  if (!product) return 0;
  if (product.sizePrices && size && product.sizePrices[size] !== undefined) {
    return product.sizePrices[size];
  }
  if (product.sizePrices && product.defaultSize && product.sizePrices[product.defaultSize] !== undefined) {
    return product.sizePrices[product.defaultSize];
  }
  return SIZE_BASE_PRICES[size] || 2250000;
}

function formatRupiah(amount) {
  return 'Rp ' + Number(amount || 0).toLocaleString('id-ID');
}

// =========================================================================
// HELPER KONEKSI SUPABASE REST API
// =========================================================================
function isSupabaseConfigured() {
  return (
    SUPABASE_URL &&
    SUPABASE_ANON_KEY &&
    !SUPABASE_URL.includes('YOUR_PROJECT_ID') &&
    !SUPABASE_ANON_KEY.includes('YOUR_SUPABASE_ANON_KEY')
  );
}

async function supabaseRestFetch(path, options = {}) {
  if (!isSupabaseConfigured()) return null;
  const url = `${SUPABASE_URL.replace(/\/$/, '')}/rest/v1/${path}`;
  const headers = {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };
  const response = await fetch(url, { ...options, headers });
  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Supabase error (${response.status}): ${errText}`);
  }
  if (response.status === 204) return null;
  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

// =========================================================================
// DATA SLIDER HERO FULL-SCREEN
// =========================================================================
const HERO_SLIDES = [
  {
    image: '/asset-bg/background1.jpe',
    caption: 'Operasional Gudang Logistik Intensitas Tinggi'
  },
  {
    image: '/asset-bg/background2.jpe',
    caption: 'Armada Forklift Elektrik & LPG Presisi'
  },
  {
    image: '/asset-bg/background3.jpe',
    caption: 'Ketangguhan Heavy-Duty Pelabuhan & Manufaktur'
  },
  {
    image: '/asset-bg/background4.jpe',
    caption: 'Kompon Karet Industri Berstandar Internasional'
  }
];

// =========================================================================
// KATALOG 24 SERI PRODUK BAN FORKLIFT
// =========================================================================
const TIRE_PRODUCTS = [
  {
    id: 'solidace-pro-e',
    code: 'FT-SLD-101',
    name: 'Solidace Pro-E',
    tagline: 'Kendali operasional optimal & hemat baterai forklift elektrik',
    category: 'Solid',
    fuelCompatibility: ['Elektrik', 'LPG'],
    sizes: ['6.00-9', '7.00-12', '18x7-8', '28x9-15'],
    defaultSize: '6.00-9',
    loadCapacity: '3.250 kg @ 25 km/jam',
    treadDepth: '28.5 mm',
    compound: 'Low-Rolling-Resistance Dual Compound',
    warranty: '3.500 Jam Operasi / 2 Tahun',
    treadPattern: 'solid-lug',
    badge: 'ELECTRIC OPTIMIZED',
    images: getImagesForProduct('solidace-pro-e', 'Solidace Pro-E'),
    treadImage: PRODUCT_IMAGES['solidace-pro-e'].tread,
    description:
      'Solidace Pro-E dirancang khusus dengan teknologi kompon hambatan gulir rendah (Low Rolling Resistance) yang menghemat konsumsi daya baterai forklift elektrik secara signifikan. Struktur 3-lapisan karet padat meredam getaran secara optimal sekaligus bebas risiko bocor.',
    features: [
      'Hambatan gulir ultra-rendah memperpanjang siklus operasional baterai forklift elektrik.',
      'Lapisan tengah (cushion layer) berelastisitas tinggi menjaga kenyamanan operator.',
      'Anti bocor (puncture-proof) pada permukaan lantai beton maupun aspal kasar.',
      'Tersedia pemesanan langsung di website maupun kerja sama pengadaan via WhatsApp.'
    ],
    specs: {
      Konstruksi: 'Solid Resilient 3-Stage',
      'Kecocokan Penggerak': 'Forklift Elektrik & LPG',
      'Kekerasan Tapak': '72 Shore A',
      'Stabilitas Lateral': 'Tinggi (Reinforced Sidewall)',
      'Standar Sertifikasi': 'ETRTO / TRA Industrial Standard'
    }
  },
  {
    id: 'dynalift-lpg-max',
    code: 'FT-SLD-204',
    name: 'DynaLift LPG-Max',
    tagline: 'Kontrol optimal & tahan panas untuk armada LPG multi-shift',
    category: 'Solid',
    fuelCompatibility: ['LPG', 'Diesel'],
    sizes: ['7.00-12', '28x9-15', '8.25-15', '6.50-10'],
    defaultSize: '7.00-12',
    loadCapacity: '4.100 kg @ 25 km/jam',
    treadDepth: '31.0 mm',
    compound: 'Heat-Dissipating High Tensile Rubber',
    warranty: '4.000 Jam Operasi / 2 Tahun',
    treadPattern: 'deep-traction',
    badge: 'LPG & HYBRID PRO',
    images: getImagesForProduct('dynalift-lpg-max', 'DynaLift LPG-Max'),
    treadImage: PRODUCT_IMAGES['dynalift-lpg-max'].tread,
    description:
      'DynaLift LPG-Max menghadirkan keseimbangan traksi dan disipasi panas tingkat tinggi untuk forklift bertenaga LPG/Gas yang beroperasi non-stop dalam 3 shift dengan pengereman presisi.',
    features: [
      'Formula karet tahan penumpukan panas untuk operasi 24 jam nonstop.',
      'Desain blok tapak lebar memaksimalkan stabilitas angkat pada ketinggian mast tinggi.',
      'Kompatibel untuk unit forklift LPG maupun Diesel menengah.',
      'Tersedia berbagai ukuran velg standar industri.'
    ],
    specs: {
      Konstruksi: 'Heavy-Duty Solid Tire',
      'Kecocokan Penggerak': 'Forklift LPG & Diesel',
      'Kekerasan Tapak': '74 Shore A',
      'Ketahanan Aus': '+24% Lebih Lama dari Standar',
      'Standar Sertifikasi': 'ISO 9001 & ETRTO'
    }
  },
  {
    id: 'cleanfloor-nm-white',
    code: 'FT-NMK-402',
    name: 'CleanFloor Non-Marking',
    tagline: 'Maksimalkan kebersihan lantai & jangkauan operasional forklift Anda',
    category: 'Non-Marking',
    fuelCompatibility: ['Elektrik', 'LPG'],
    sizes: ['6.00-9', '18x7-8', '7.00-12', '6.50-10'],
    defaultSize: '18x7-8',
    loadCapacity: '2.950 kg @ 25 km/jam',
    treadDepth: '26.5 mm',
    compound: 'Silica-Reinforced White Non-Marking Elastomer',
    warranty: '3.500 Jam Operasi / 2 Tahun',
    treadPattern: 'non-marking',
    badge: 'CLEAN ROOM SPEC',
    images: getImagesForProduct('cleanfloor-nm-white', 'CleanFloor Non-Marking'),
    treadImage: PRODUCT_IMAGES['cleanfloor-nm-white'].tread,
    description:
      'Menggunakan silika murni sebagai pengganti karbon hitam, CleanFloor Non-Marking menjamin lantai epoksi pabrik makanan, minuman, farmasi, dan elektronik tetap bersih tanpa jejak gesekan ban hitam.',
    features: [
      '100% bebas noda hitam pada lantai keramik, epoksi, maupun beton poles.',
      'Kompon silika generasi baru yang tidak mudah getas dan memiliki daya cengkeram basah tinggi.',
      'Tingkat kebisingan rendah saat bermanuver di lorong sempit (narrow aisle).',
      'Sertifikasi higienis untuk gudang pangan dan farmasi.'
    ],
    specs: {
      Konstruksi: 'Solid Non-Marking Silica Compound',
      'Kecocokan Penggerak': 'Forklift Elektrik & LPG Indoor',
      'Warna Kompon': 'Putih Gading / Abu Terang Industrial',
      'Sertifikasi Kebersihan': 'Food-Grade Warehouse Compliant',
      'Standar Sertifikasi': 'ETRTO Clean-Floor Spec'
    }
  },
  {
    id: 'presson-cushion-v',
    code: 'FT-POB-501',
    name: 'Press-On Cushion V',
    tagline: 'Stabilitas tinggi & ramah lingkungan, disempurnakan untuk reach truck',
    category: 'Press-On',
    fuelCompatibility: ['Elektrik'],
    sizes: ['18x7-8', '16x6-10.5', '21x7-15', '22x9-16'],
    defaultSize: '18x7-8',
    loadCapacity: '3.100 kg @ 20 km/jam',
    treadDepth: '24.0 mm',
    compound: 'Steel-Bonded High Density Elastomer',
    warranty: '3.500 Jam Operasi / 2 Tahun',
    treadPattern: 'press-on',
    badge: 'REACH TRUCK SPEC',
    images: getImagesForProduct('presson-cushion-v', 'Press-On Cushion V'),
    treadImage: PRODUCT_IMAGES['presson-cushion-v'].tread,
    description:
      'Press-On Cushion V menempel permanen pada band baja presisi tinggi untuk aplikasi forklift elektrik tipe reach truck dan counterbalance kompak dengan stabilitas angkat tinggi.',
    features: [
      'Ikatan kimiawi karet-ke-baja (steel-bonded) anti lepas di bawah torsi motor elektrik instan.',
      'Profil tapak datar memperluas bidang kontak lantai untuk keamanan angkat tinggi.',
      'Tersedia versi standar maupun anti-statis.',
      'Presisi tinggi dengan toleransi ring baja ±0.15 mm.'
    ],
    specs: {
      Konstruksi: 'Steel-Band Press-On Solid',
      'Kecocokan Penggerak': 'Forklift Elektrik / Reach Truck',
      'Profil Tapak': 'Smooth / Traction Grooved',
      'Toleransi Presisi': '±0.15 mm Steel Ring',
      'Standar Sertifikasi': 'TRA Press-On Standard'
    }
  },
  {
    id: 'gripmaster-diesel-x',
    code: 'FT-PNM-308',
    name: 'GripMaster Diesel-X',
    tagline: 'Tangguh di segala medan berat & terminal pelabuhan',
    category: 'Pneumatic',
    fuelCompatibility: ['Diesel', 'LPG'],
    sizes: ['8.25-15', '28x9-15', '7.00-12', '10.00-20'],
    defaultSize: '8.25-15',
    loadCapacity: '5.400 kg @ 25 km/jam',
    treadDepth: '34.0 mm',
    compound: 'Cut & Chip Resistant Industrial Natural Rubber',
    warranty: '3.000 Jam Operasi / 2 Tahun',
    treadPattern: 'pneumatic-armor',
    badge: 'HEAVY DIESEL',
    images: getImagesForProduct('gripmaster-diesel-x', 'GripMaster Diesel-X'),
    treadImage: PRODUCT_IMAGES['gripmaster-diesel-x'].tread,
    description:
      'GripMaster Diesel-X adalah ban pneumatic berlapis karkas ekstra tebal untuk forklift diesel berkapasitas besar di pelabuhan, pabrik baja, perkayuan, dan medan tidak rata.',
    features: [
      'Dinding samping (sidewall) diperkuat pelindung anti-sobek akibat benturan kerikil tajam.',
      'Alur tapak dalam membuang air dan lumpur secara instan di area outdoor.',
      'Meredam guncangan beban berat sehingga menjaga keawetan sistem hidrolik forklift.',
      'Paket lengkap set ban luar, ban dalam, dan flap industri.'
    ],
    specs: {
      Konstruksi: 'Bias-Ply Reinforced Pneumatic (Set Ban + Ban Dalam + Flap)',
      'Kecocokan Penggerak': 'Forklift Diesel Heavy-Duty',
      'Ply Rating': '14 PR / 16 PR',
      'Tekanan Angin Ideal': '100 - 115 PSI',
      'Standar Sertifikasi': 'TRA Heavy Industrial'
    }
  },
  {
    id: 'ecocycle-retread-pro',
    code: 'FT-ECO-609',
    name: 'EcoCycle Green-X',
    tagline: 'Kompon karet daur ulang untuk traksi luar biasa & efisiensi armada',
    category: 'Solid',
    fuelCompatibility: ['Elektrik', 'LPG', 'Diesel'],
    sizes: ['6.00-9', '7.00-12', '28x9-15', '8.25-15'],
    defaultSize: '7.00-12',
    loadCapacity: '3.600 kg @ 25 km/jam',
    treadDepth: '29.0 mm',
    compound: '45% Micronized Recycled Elastomer + Virgin Polymer',
    warranty: '3.000 Jam Operasi / 18 Bulan',
    treadPattern: 'eco-tread',
    badge: 'ECO RECYCLE SERIES',
    images: getImagesForProduct('ecocycle-retread-pro', 'EcoCycle Green-X'),
    treadImage: PRODUCT_IMAGES['ecocycle-retread-pro'].tread,
    description:
      'Hasil inovasi pusat daur ulang FORKTIRE PRO: memadukan polimer murni dengan 45% karet mikronisasi hasil pengolahan ban bekas berkualitas tinggi untuk mendukung program pabrik hijau.',
    features: [
      'Mendukung laporan keberlanjutan (ESG / Green Factory) perusahaan.',
      'Kompatibel untuk seluruh jenis forklift: Elektrik, LPG, maupun Diesel.',
      'Sertifikat kontribusi lingkungan diterbitkan setiap pembelian.',
      'Daya cengkeram optimal di permukaan basah maupun kering.'
    ],
    specs: {
      Konstruksi: 'Eco-Engineered Solid Resilient',
      'Kecocokan Penggerak': 'Semua Jenis (Elektrik, LPG, Diesel)',
      'Kandungan Daur Ulang': '45% Certified Recycled Rubber',
      'Reduksi Emisi CO2': 'Hingga 38 kg CO2 per Ban',
      'Standar Sertifikasi': 'Green Industrial Tire Standard'
    }
  },
  {
    id: 'heavyport-solid-hd',
    code: 'FT-SLD-712',
    name: 'HeavyPort Solid HD',
    tagline: 'Ban semua posisi untuk kondisi indoor & outdoor ekstrem',
    category: 'Solid',
    fuelCompatibility: ['Diesel', 'LPG'],
    sizes: ['8.25-15', '28x9-15', '10.00-20', '7.00-12'],
    defaultSize: '8.25-15',
    loadCapacity: '6.200 kg @ 25 km/jam',
    treadDepth: '36.0 mm',
    compound: 'Ultra-Dense Cut-Proof Industrial Compound',
    warranty: '4.500 Jam Operasi / 2 Tahun',
    treadPattern: 'solid-lug',
    badge: 'ALL-POSITION HEAVY',
    images: getImagesForProduct('heavyport-solid-hd', 'HeavyPort Solid HD'),
    treadImage: PRODUCT_IMAGES['heavyport-solid-hd'].tread,
    description:
      'HeavyPort Solid HD dirancang untuk forklift kapasitas besar yang bekerja di lingkungan ekstrem seperti pabrik peleburan logam, terminal peti kemas, dan pusat distribusi berat.',
    features: [
      'Kawat bead baja bertegangan tinggi mencegah ban berputar pada velg saat torsi puncak.',
      'Kompon ultra-padat tahan terhadap serpihan logam, kaca, dan beton kasar.',
      'Cocok untuk posisi kemudi (steer) maupun penggerak (drive) pada forklift berat.',
      'Kedalaman tapak ekstra 36 mm untuk masa pakai maksimal.'
    ],
    specs: {
      Konstruksi: 'Ultra-Heavy Solid Resilient',
      'Kecocokan Penggerak': 'Forklift Diesel & LPG Kapasitas Besar',
      'Kekerasan Tapak': '76 Shore A',
      'Kedalaman Alur': '36.0 mm Extra-Deep',
      'Standar Sertifikasi': 'ETRTO / ISO Heavy Industrial'
    }
  },
  // Seri #8 s/d #24 (Melengkapi 24 Seri Katalog Ban Forklift)
  ...[
    {
      id: 'voltglide-e-compact',
      code: 'FT-SLD-108',
      name: 'VoltGlide E-Compact',
      tagline: 'Manuver lincah lorong sempit untuk forklift elektrik 1.5 - 2 ton',
      category: 'Solid',
      fuelCompatibility: ['Elektrik'],
      sizes: ['18x7-8', '16x6-8', '6.00-9'],
      defaultSize: '18x7-8',
      loadCapacity: '2.450 kg @ 25 km/jam',
      treadDepth: '25.0 mm',
      compound: 'Ultra-Low Energy Loss Compound',
      badge: 'ELECTRIC COMPACT'
    },
    {
      id: 'thermacore-lpg-350',
      code: 'FT-SLD-215',
      name: 'ThermaCore LPG-350',
      tagline: 'Stabilitas termal tinggi untuk operasi forklift gas 3 shift',
      category: 'Solid',
      fuelCompatibility: ['LPG'],
      sizes: ['6.50-10', '7.00-12', '28x9-15'],
      defaultSize: '6.50-10',
      loadCapacity: '3.400 kg @ 25 km/jam',
      treadDepth: '29.5 mm',
      compound: 'Cool-Core Center Cushion Rubber',
      badge: 'THERMAL SHIELD'
    },
    {
      id: 'steellug-diesel-900',
      code: 'FT-SLD-319',
      name: 'SteelLug Diesel-900',
      tagline: 'Cengkeraman blok dalam untuk forklift diesel di area konstruksi',
      category: 'Solid',
      fuelCompatibility: ['Diesel'],
      sizes: ['8.25-15', '10.00-20', '300-15'],
      defaultSize: '300-15',
      loadCapacity: '6.800 kg @ 25 km/jam',
      treadDepth: '38.0 mm',
      compound: 'Cut-Resistant Mining & Port Compound',
      badge: 'EXTREME TORQUE'
    },
    {
      id: 'puresilica-nm-plus',
      code: 'FT-NMK-411',
      name: 'PureSilica NM-Plus',
      tagline: 'Standar kebersihan tinggi untuk industri farmasi & cold storage',
      category: 'Non-Marking',
      fuelCompatibility: ['Elektrik'],
      sizes: ['18x7-8', '6.00-9', '6.50-10'],
      defaultSize: '6.00-9',
      loadCapacity: '2.850 kg @ 25 km/jam',
      treadDepth: '26.0 mm',
      compound: 'Cold-Flex Non-Marking Silica',
      badge: 'COLD STORAGE READY'
    },
    {
      id: 'airforce-pnm-14pr',
      code: 'FT-PNM-322',
      name: 'AirForce Pneumatic 14PR',
      tagline: 'Redaman suspensi udara maksimal di jalan berbatu & tidak rata',
      category: 'Pneumatic',
      fuelCompatibility: ['Diesel', 'LPG'],
      sizes: ['6.00-9', '6.50-10', '7.00-12'],
      defaultSize: '7.00-12',
      loadCapacity: '3.700 kg @ 25 km/jam',
      treadDepth: '27.5 mm',
      compound: '14-Ply Reinforced Nylon Casing',
      badge: '14-PLY ARMOR'
    },
    {
      id: 'cushionband-smooth-s',
      code: 'FT-POB-514',
      name: 'CushionBand Smooth-S',
      tagline: 'Tapak halus tanpa getaran untuk lantai gudang epoksi mulus',
      category: 'Press-On',
      fuelCompatibility: ['Elektrik'],
      sizes: ['16x6-10.5', '18x7-8', '21x7-15'],
      defaultSize: '16x6-10.5',
      loadCapacity: '2.900 kg @ 20 km/jam',
      treadDepth: '23.0 mm',
      compound: 'High-Load Smooth Cushion Elastomer',
      badge: 'ZERO VIBRATION'
    },
    {
      id: 'cushionband-trax-g',
      code: 'FT-POB-528',
      name: 'CushionBand Trax-G',
      tagline: 'Press-on beralur traksi untuk tanjakan dock leveler basah',
      category: 'Press-On',
      fuelCompatibility: ['Elektrik', 'LPG'],
      sizes: ['21x7-15', '22x9-16', '18x7-8'],
      defaultSize: '21x7-15',
      loadCapacity: '3.550 kg @ 20 km/jam',
      treadDepth: '25.5 mm',
      compound: 'Wet-Grip Grooved Steel-Band Rubber',
      badge: 'WET DOCK GRIP'
    },
    {
      id: 'megacargo-pnm-16pr',
      code: 'FT-PNM-335',
      name: 'MegaCargo Pneumatic 16PR',
      tagline: 'Kapasitas angkut peti kemas hingga 8 ton di terminal kargo',
      category: 'Pneumatic',
      fuelCompatibility: ['Diesel'],
      sizes: ['8.25-15', '10.00-20', '12.00-20'],
      defaultSize: '10.00-20',
      loadCapacity: '7.900 kg @ 25 km/jam',
      treadDepth: '37.0 mm',
      compound: '16-Ply Heavy Container Handling Rubber',
      badge: 'CONTAINER SPEC'
    },
    {
      id: 'hybriddrive-allfuel',
      code: 'FT-SLD-240',
      name: 'HybridDrive All-Fuel',
      tagline: 'Satu solusi ban serbaguna untuk armada campuran Elektrik, LPG & Diesel',
      category: 'Solid',
      fuelCompatibility: ['Elektrik', 'LPG', 'Diesel'],
      sizes: ['6.00-9', '6.50-10', '7.00-12', '28x9-15'],
      defaultSize: '28x9-15',
      loadCapacity: '4.250 kg @ 25 km/jam',
      treadDepth: '31.5 mm',
      compound: 'Balanced Multi-Fleet Tri-Compound',
      badge: 'MULTI-FLEET PRO'
    },
    {
      id: 'cleanroom-nm-heavy',
      code: 'FT-NMK-433',
      name: 'CleanRoom NM-Heavy',
      tagline: 'Ban non-marking kapasitas tinggi untuk forklift LPG & Elektrik 3.5 ton',
      category: 'Non-Marking',
      fuelCompatibility: ['Elektrik', 'LPG'],
      sizes: ['7.00-12', '28x9-15', '8.25-15'],
      defaultSize: '7.00-12',
      loadCapacity: '4.050 kg @ 25 km/jam',
      treadDepth: '30.0 mm',
      compound: 'High-Load White Silica Polymer',
      badge: 'HEAVY CLEAN SPEC'
    },
    {
      id: 'portmaster-radial-x',
      code: 'FT-PNM-348',
      name: 'PortMaster Radial-X',
      tagline: 'Konstruksi radial baja untuk jarak tempuh jauh di area pelabuhan',
      category: 'Pneumatic',
      fuelCompatibility: ['Diesel'],
      sizes: ['8.25-15', '10.00-20', '300-15'],
      defaultSize: '8.25-15',
      loadCapacity: '6.100 kg @ 30 km/jam',
      treadDepth: '33.5 mm',
      compound: 'All-Steel Radial Industrial Casing',
      badge: 'ALL-STEEL RADIAL'
    },
    {
      id: 'ecotread-reclaim-2',
      code: 'FT-ECO-622',
      name: 'EcoTread Reclaim-2',
      tagline: 'Kompon ramah lingkungan berdaya tahan tinggi untuk gudang distribusi',
      category: 'Solid',
      fuelCompatibility: ['Elektrik', 'LPG'],
      sizes: ['6.00-9', '6.50-10', '7.00-12'],
      defaultSize: '6.50-10',
      loadCapacity: '3.300 kg @ 25 km/jam',
      treadDepth: '28.0 mm',
      compound: '40% Recycled Micronized Rubber Matrix',
      badge: 'GREEN CERTIFIED'
    },
    {
      id: 'maxload-solid-300',
      code: 'FT-SLD-735',
      name: 'MaxLoad Solid 300-15',
      tagline: 'Profil tapak ekstra lebar untuk stabilitas beban berat 5 - 7 ton',
      category: 'Solid',
      fuelCompatibility: ['Diesel', 'LPG'],
      sizes: ['300-15', '8.25-15', '28x9-15'],
      defaultSize: '300-15',
      loadCapacity: '6.500 kg @ 25 km/jam',
      treadDepth: '35.5 mm',
      compound: 'Wide-Footprint High Density Compound',
      badge: 'WIDE FOOTPRINT'
    },
    {
      id: 'antistatic-presson-pro',
      code: 'FT-POB-541',
      name: 'AntiStatic Press-On Pro',
      tagline: 'Disipasi muatan statis aman untuk pabrik kimia & elektronik presisi',
      category: 'Press-On',
      fuelCompatibility: ['Elektrik'],
      sizes: ['18x7-8', '16x6-10.5', '22x9-16'],
      defaultSize: '18x7-8',
      loadCapacity: '3.050 kg @ 20 km/jam',
      treadDepth: '24.5 mm',
      compound: 'Conductive Static-Dissipative Elastomer',
      badge: 'ESD SAFE SPEC'
    },
    {
      id: 'coldchain-nm-arctic',
      code: 'FT-NMK-450',
      name: 'ColdChain NM-Arctic',
      tagline: 'Cengkeraman tetap lentur pada suhu gudang beku hingga -25°C',
      category: 'Non-Marking',
      fuelCompatibility: ['Elektrik'],
      sizes: ['18x7-8', '6.00-9', '7.00-12'],
      defaultSize: '18x7-8',
      loadCapacity: '2.900 kg @ 20 km/jam',
      treadDepth: '27.0 mm',
      compound: 'Sub-Zero Soft Silica Non-Marking',
      badge: 'FREEZER -25°C'
    },
    {
      id: 'quicksnap-easyfit-e',
      code: 'FT-SLD-165',
      name: 'QuickSnap EasyFit-E',
      tagline: 'Sistem lip/klik bawaan mempercepat pemasangan velg tanpa ring terpisah',
      category: 'Solid',
      fuelCompatibility: ['Elektrik', 'LPG'],
      sizes: ['6.00-9', '6.50-10', '7.00-12', '28x9-15'],
      defaultSize: '6.00-9',
      loadCapacity: '3.450 kg @ 25 km/jam',
      treadDepth: '29.0 mm',
      compound: 'Integrated Heel-Lock Solid Compound',
      badge: 'QUICK-FIT LIP'
    },
    {
      id: 'titanhaul-diesel-1200',
      code: 'FT-SLD-780',
      name: 'TitanHaul Diesel-1200',
      tagline: 'Seri flagship kelas berat untuk forklift kontainer & industri baja',
      category: 'Solid',
      fuelCompatibility: ['Diesel'],
      sizes: ['10.00-20', '12.00-20', '300-15'],
      defaultSize: '12.00-20',
      loadCapacity: '8.500 kg @ 25 km/jam',
      treadDepth: '40.0 mm',
      compound: 'Titan-Armor Ultra Cut-Proof Rubber',
      badge: 'FLAGSHIP 8.5 TON'
    }
  ].map((item) => ({
    ...item,
    images: getImagesForProduct(item.id, item.name),
    treadImage: PRODUCT_IMAGES[item.id]?.tread || FALLBACK_IMG,
    warranty: '3.500 Jam Operasi / 2 Tahun',
    treadPattern:
      item.category === 'Non-Marking'
        ? 'non-marking'
        : item.category === 'Press-On'
        ? 'press-on'
        : item.category === 'Pneumatic'
        ? 'pneumatic-armor'
        : 'solid-lug',
    description: `${item.name} (${item.code}) merupakan bagian dari 24 lini seri ban forklift unggulan FORKTIRE PRO yang dirancang untuk memaksimalkan efisiensi operasional, keselamatan angkat beban berat, dan umur pakai jangka panjang pada armada ${item.fuelCompatibility.join(', ')}.`,
    features: [
      `Formulasi kompon khusus (${item.compound}) untuk kestabilan dan ketahanan aus maksimal.`,
      `Kapasitas beban hingga ${item.loadCapacity} dengan kedalaman alur tapak ${item.treadDepth}.`,
      'Mendukung program Gratis Ongkir area Jabodetabek serta pembayaran COD & Transfer Bank.',
      'Dapat dipesan langsung via keranjang website maupun kerja sama pengadaan via WhatsApp.'
    ],
    specs: {
      Konstruksi: `${item.category} Industrial Grade`,
      'Kecocokan Penggerak': `Forklift ${item.fuelCompatibility.join(' / ')}`,
      Kompon: item.compound,
      'Kedalaman Alur': item.treadDepth,
      'Standar Sertifikasi': 'ETRTO / ISO 9001:2015'
    }
  }))
];

TIRE_PRODUCTS.forEach((prod, idx) => {
  prod.sizePrices = buildSizePricesForProduct(prod, idx);
});

function buildWhatsAppLink(messageText) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(messageText)}`;
}

// =========================================================================
// KOMPONEN UTAMA APLIKASI (SEMUA HOOKS BERADA DI DALAM KOMPONEN INI)
// =========================================================================
export default function App() {
  // Navigation & UI State
  const [activePage, setActivePage] = useState('home'); // 'home' | 'products' | 'product-detail' | 'trade-in' | 'about' | 'dashboard'
  const [selectedProductId, setSelectedProductId] = useState('solidace-pro-e');
  const [selectedGalleryIdx, setSelectedGalleryIdx] = useState(0);
  const [heroSlideIndex, setHeroSlideIndex] = useState(0);
  const [tradeInTab, setTradeInTab] = useState('fuel'); // 'fuel' | 'buy-used'
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Top Search Bar Inputs
  const [topSearchQuery, setTopSearchQuery] = useState('');
  const [topSearchFuel, setTopSearchFuel] = useState('ALL');
  const [topSearchType, setTopSearchType] = useState('ALL');

  // Product Catalog Filters
  const [filters, setFilters] = useState({
    query: '',
    fuelType: 'ALL',
    tireType: 'ALL',
    size: 'ALL'
  });

  // Product Detail Config
  const [detailSize, setDetailSize] = useState('6.00-9');
  const [detailQty, setDetailQty] = useState(4);
  const [cardSelectedSizes, setCardSelectedSizes] = useState({});

  // Trade-In Forms State
  const [fuelChoice, setFuelChoice] = useState('Elektrik');
  const [fuelCapacity, setFuelCapacity] = useState('1.5 - 2.5 Ton');
  const [fuelUnitCount, setFuelUnitCount] = useState(2);
  const [fuelTargetTire, setFuelTargetTire] = useState(TIRE_PRODUCTS[0].name);
  const [fuelNotes, setFuelNotes] = useState('');

  const [usedTireCategory, setUsedTireCategory] = useState('Menengah (7.00-12 / 28x9-15)');
  const [usedTireQty, setUsedTireQty] = useState(4);
  const [usedTireCondition, setUsedTireCondition] = useState('Kondisi Casing Utuh (Layak Vulkanisir / Daur Ulang)');
  const [usedTireNotes, setUsedTireNotes] = useState('');
  const [usedTirePhotos, setUsedTirePhotos] = useState([]);
  const [usedTirePhotoError, setUsedTirePhotoError] = useState('');

  // Auth & User Profile State
  const [user, setUser] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authTab, setAuthTab] = useState('login');
  const [authModalTitle, setAuthModalTitle] = useState('Masuk ke Akun Anda');
  const [pendingAction, setPendingAction] = useState(null);

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [regName, setRegName] = useState('');
  const [regCompany, setRegCompany] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regAddress, setRegAddress] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');

  // Account Settings Form State in Dashboard
  const [accountForm, setAccountForm] = useState({
    fullName: '',
    company: '',
    phone: '',
    fullAddress: ''
  });

  // Shopping Cart & Checkout State
  const [cart, setCart] = useState([]);
  const [checkoutPaymentMethod, setCheckoutPaymentMethod] = useState('COD (Cash on Delivery)');
  const [transferSenderName, setTransferSenderName] = useState('');
  const [checkoutNotes, setCheckoutNotes] = useState('');
  const [copiedAccountText, setCopiedAccountText] = useState('');
  const [dashboardTab, setDashboardTab] = useState('orders'); // 'orders' | 'cart' | 'account'

  // Transactions & Supabase Sync State
  const [isSyncingSupabase, setIsSyncingSupabase] = useState(false);
  const [transactions, setTransactions] = useState([
    {
      id: 'TRX-89241',
      orderCode: 'ORD-FT-892410',
      date: '14 Nov 2026',
      type: 'Pemesanan Langsung Website',
      summary: '4x Solidace Pro-E (6.00-9)',
      items: [
        {
          productId: 'solidace-pro-e',
          code: 'FT-SLD-101',
          name: 'Solidace Pro-E',
          size: '6.00-9',
          unitPrice: 1950000,
          qty: 4
        }
      ],
      tirePhotos: [],
      totalQty: 4,
      totalAmount: 7800000,
      pic: 'Hendra Wijaya',
      phone: '0812-8890-1122',
      company: 'PT Nusantara Logistik Perkasa',
      shippingAddress: 'Kawasan Industri Jababeka Tahap II Blok FF No. 12, Cikarang, Bekasi',
      paymentMethod: 'Transfer Bank BCA',
      transferSender: 'PT Nusantara Logistik Perkasa',
      notes: 'Pengiriman pagi hari ke pintu loading dock B.',
      adminNote: 'Pembayaran BCA terverifikasi. Armada pengiriman dijadwalkan.',
      channel: 'Transaksi Langsung Website',
      status: 'Diterima'
    }
  ]);

  // Notification Modal State (Replaces alert())
  const [notifModal, setNotifModal] = useState({
    open: false,
    title: '',
    message: '',
    waLink: null,
    accent: 'emerald'
  });

  // =========================================================================
  // SINKRONISASI STATUS TRANSAKSI DARI SUPABASE (DITERIMA / DITOLAK / BARANG HABIS)
  // =========================================================================
  const syncTransactionsFromSupabase = useCallback(async (emailToSync) => {
    if (!isSupabaseConfigured() || !emailToSync) return;
    setIsSyncingSupabase(true);
    try {
      const rows = await supabaseRestFetch(
        `transactions?user_email=eq.${encodeURIComponent(emailToSync)}&order=created_at.desc`
      );
      if (Array.isArray(rows)) {
        const mapped = rows.map((row) => {
          let parsedItems = [];
          try {
            if (Array.isArray(row.items_json)) {
              parsedItems = row.items_json;
            } else if (typeof row.items_json === 'string' && row.items_json.trim()) {
              parsedItems = JSON.parse(row.items_json);
            }
          } catch {
            parsedItems = [];
          }

          const createdDate = row.created_at
            ? new Date(row.created_at).toLocaleDateString('id-ID', {
                day: '2-digit',
                month: 'short',
                year: 'numeric'
              })
            : 'Hari Ini';

          return {
            id: row.trx_id || `TRX-${row.id}`,
            orderCode: row.order_code || row.trx_id,
            date: createdDate,
            type: row.trx_type || 'Pemesanan Langsung Website',
            summary: row.summary || '',
            items: parsedItems.filter((it) => !it || it.kind !== 'used_tire_photo'),
            tirePhotos: parsedItems.filter((it) => it && it.kind === 'used_tire_photo'),
            totalQty: row.total_qty || 1,
            totalAmount: row.total_amount || 0,
            pic: row.pic_name || '',
            phone: row.phone || '-',
            shippingAddress: row.shipping_address || '',
            company: row.company || '',
            notes: row.notes || '',
            paymentMethod: row.payment_method || 'COD (Cash on Delivery)',
            transferSender: row.transfer_sender || '',
            adminNote: row.admin_note || '',
            channel: 'Supabase Cloud Sync',
            status: row.status || 'Menunggu Verifikasi Admin'
          };
        });
        setTransactions(mapped);
      }
    } catch (err) {
      console.error('Supabase sync error:', err);
    } finally {
      setIsSyncingSupabase(false);
    }
  }, []);

  // Auto-Slide Hero Background saat berada di Beranda
  useEffect(() => {
    if (activePage !== 'home') return;
    const timer = setInterval(() => {
      setHeroSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [activePage]);

  // Sinkronisasi berkala status transaksi dari Supabase
  useEffect(() => {
    const email = user?.email;
    if (!email || !isSupabaseConfigured()) return;

    const initialSyncTimer = setTimeout(() => {
      syncTransactionsFromSupabase(email);
    }, 0);

    const interval = setInterval(() => {
      syncTransactionsFromSupabase(email);
    }, 15000);

    return () => {
      clearTimeout(initialSyncTimer);
      clearInterval(interval);
    };
  }, [user?.email, syncTransactionsFromSupabase]);

  // =========================================================================
  // NAVIGASI & FILTER HELPERS
  // =========================================================================
  const navigateTo = (page, subParam = null) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    if (page === 'product-detail' && subParam) {
      const prod = TIRE_PRODUCTS.find((p) => p.id === subParam);
      setSelectedProductId(subParam);
      setSelectedGalleryIdx(0);
      if (prod) {
        setDetailSize(prod.defaultSize);
        setDetailQty(4);
      }
    }
    if (page === 'trade-in' && subParam) {
      setTradeInTab(subParam);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProductDetail = (productId) => {
    navigateTo('product-detail', productId);
  };

  const filterAndGoProducts = (tireType) => {
    setFilters({
      query: '',
      fuelType: 'ALL',
      tireType,
      size: 'ALL'
    });
    navigateTo('products');
  };

  const handleTopSearchSubmit = (e) => {
    e.preventDefault();
    setFilters({
      query: topSearchQuery.trim(),
      fuelType: topSearchFuel,
      tireType: topSearchType,
      size: 'ALL'
    });
    setSearchOpen(false);
    navigateTo('products');
  };

  const quickSearchSize = (sizeVal) => {
    setFilters({
      query: sizeVal,
      fuelType: 'ALL',
      tireType: 'ALL',
      size: 'ALL'
    });
    setSearchOpen(false);
    navigateTo('products');
  };

  const resetAllFilters = () => {
    setFilters({
      query: '',
      fuelType: 'ALL',
      tireType: 'ALL',
      size: 'ALL'
    });
  };

  // =========================================================================
  // AUTHENTICATION & SUPABASE USER SYNC
  // =========================================================================
  const openAuthModal = (defaultTab = 'login', customHeading = null) => {
    setAuthTab(defaultTab);
    setAuthModalTitle(
      customHeading || (defaultTab === 'login' ? 'Masuk ke Akun Anda' : 'Daftar Akun Perusahaan / Mitra')
    );
    setAuthModalOpen(true);
  };

  const upsertUserToSupabase = async (userObj) => {
    if (!isSupabaseConfigured() || !userObj?.email) return;
    try {
      await supabaseRestFetch('app_users?on_conflict=email', {
        method: 'POST',
        headers: {
          Prefer: 'resolution=merge-duplicates,return=minimal'
        },
        body: JSON.stringify({
          email: userObj.email,
          full_name: userObj.name,
          company: userObj.company || '',
          phone: userObj.phone || '',
          full_address: userObj.fullAddress || ''
        })
      });
    } catch (err) {
      console.error('Supabase user upsert error:', err);
    }
  };

  const completeAuthSuccess = async (userObj) => {
    setUser(userObj);
    setAccountForm({
      fullName: userObj.name || '',
      company: userObj.company || '',
      phone: userObj.phone || '',
      fullAddress: userObj.fullAddress || ''
    });
    setTransferSenderName(userObj.company || userObj.name || '');
    setAuthModalOpen(false);

    await upsertUserToSupabase(userObj);
    await syncTransactionsFromSupabase(userObj.email);

    if (pendingAction) {
      const actionToRun = pendingAction;
      setPendingAction(null);
      actionToRun(userObj);
    } else {
      setDashboardTab('orders');
      navigateTo('dashboard');
      setNotifModal({
        open: true,
        title: `Selamat Datang, ${userObj.name}!`,
        message:
          'Anda berhasil masuk ke Dashboard FORKTIRE PRO. Anda dapat memantau kode pesanan, status verifikasi admin (Diterima, Ditolak, Barang Habis), serta mengatur alamat pengiriman Anda.',
        waLink: null,
        accent: 'emerald'
      });
    }
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const emailClean = loginEmail.trim();
    const namePart = emailClean.split('@')[0].replace(/[._]/g, ' ');
    const formattedName = namePart ? namePart.charAt(0).toUpperCase() + namePart.slice(1) : 'Mitra Industri';
    completeAuthSuccess({
      name: formattedName,
      company: 'PT Mitra Industri Logistik',
      phone: '0812-8890-1122',
      fullAddress: 'Kawasan Industri Jababeka Tahap II Blok FF No. 12, Cikarang, Bekasi',
      email: emailClean
    });
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    completeAuthSuccess({
      name: regName.trim(),
      company: regCompany.trim(),
      phone: regPhone.trim(),
      fullAddress: regAddress.trim(),
      email: regEmail.trim()
    });
  };

  const handleGoogleAuth = (mode = 'login') => {
    const label = mode === 'register' ? 'Pendaftaran Google' : 'Login Google';
    completeAuthSuccess({
      name: 'Rizky Pratama (Google)',
      company: `PT Armada Logistik Indonesia • ${label}`,
      phone: '0813-7744-9900',
      fullAddress: 'Jl. Raya Cakung Cilincing KM 4 No. 28, Jakarta Utara',
      email: 'rizky.pratama@gmail.com'
    });
  };

  const quickDemoLogin = () => {
    completeAuthSuccess({
      name: 'Hendra Wijaya',
      company: 'PT Nusantara Logistik Perkasa',
      phone: '0812-8890-1122',
      fullAddress: 'Kawasan Industri Jababeka Tahap II Blok FF No. 12, Cikarang, Bekasi',
      email: 'hendra.wijaya@nusantaralogistik.co.id'
    });
  };

  const handleLogout = () => {
    setUser(null);
    if (activePage === 'dashboard') {
      navigateTo('home');
    }
  };

  const handleSaveAccountSettings = async (e) => {
    e.preventDefault();
    if (!user) return;
    const updatedUser = {
      ...user,
      name: accountForm.fullName.trim() || user.name,
      company: accountForm.company.trim(),
      phone: accountForm.phone.trim(),
      fullAddress: accountForm.fullAddress.trim()
    };
    setUser(updatedUser);
    await upsertUserToSupabase(updatedUser);
    setNotifModal({
      open: true,
      title: 'Pengaturan Akun & Alamat Tersimpan!',
      message:
        'Nama Lengkap, Nomor Telepon, dan Alamat Lengkap pengiriman Anda telah diperbarui dan akan otomatis digunakan saat checkout.',
      waLink: null,
      accent: 'emerald'
    });
  };

  // =========================================================================
  // KERANJANG, CHECKOUT (COD / BCA / MANDIRI), & TRANSAKSI SUPABASE
  // =========================================================================
  const saveTransactionToSupabase = async (trxRecord, userEmail) => {
    if (!isSupabaseConfigured() || !userEmail) return;
    try {
      await supabaseRestFetch('transactions', {
        method: 'POST',
        headers: {
          Prefer: 'return=minimal'
        },
        body: JSON.stringify({
          trx_id: trxRecord.id,
          order_code: trxRecord.orderCode,
          user_email: userEmail,
          pic_name: trxRecord.pic,
          phone: trxRecord.phone,
          company: trxRecord.company,
          shipping_address: trxRecord.shippingAddress,
          trx_type: trxRecord.type,
          summary: trxRecord.summary,
          items_json: JSON.stringify(trxRecord.items || []),
          total_qty: trxRecord.totalQty || 1,
          payment_method: trxRecord.paymentMethod,
          transfer_sender: trxRecord.transferSender || '',
          notes: trxRecord.notes || '',
          status: trxRecord.status,
          admin_note: trxRecord.adminNote || ''
        })
      });
    } catch (err) {
      console.error('Failed saving transaction to Supabase:', err);
    }
  };

  const addToCart = (productId, size, qty = 1) => {
    const product = TIRE_PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const performAdd = () => {
      const unitPrice = getProductPrice(product, size);
      setCart((prev) => {
        const existingIdx = prev.findIndex((item) => item.productId === productId && item.size === size);
        if (existingIdx > -1) {
          const updated = [...prev];
          updated[existingIdx] = {
            ...updated[existingIdx],
            unitPrice,
            qty: updated[existingIdx].qty + qty
          };
          return updated;
        }
        return [
          ...prev,
          {
            productId: product.id,
            code: product.code,
            name: product.name,
            category: product.category,
            image: product.images[0]?.url || FALLBACK_IMG,
            size,
            unitPrice,
            qty
          }
        ];
      });

      setNotifModal({
        open: true,
        title: 'Berhasil Masuk Keranjang!',
        message: `<strong>${qty}x ${product.name} (${size})</strong> senilai <strong>${formatRupiah(
          unitPrice * qty
        )}</strong> telah ditambahkan ke keranjang Anda. Klik <strong>Lihat Keranjang &amp; Checkout</strong> untuk menyelesaikan transaksi.`,
        waLink: null,
        accent: 'emerald'
      });
    };

    if (!user) {
      setPendingAction(() => () => performAdd());
      openAuthModal('login', 'Masuk / Daftar Sebelum Memesan Ban');
    } else {
      performAdd();
    }
  };

  const updateCartItemQty = (index, delta) => {
    setCart((prev) => {
      const updated = [...prev];
      const nextQty = updated[index].qty + delta;
      if (nextQty <= 0) {
        updated.splice(index, 1);
      } else {
        updated[index] = { ...updated[index], qty: nextQty };
      }
      return updated;
    });
  };

  const removeCartItem = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const copyAccountNumber = (acctNum) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(acctNum).catch(() => {});
    }
    setCopiedAccountText(acctNum);
    setTimeout(() => setCopiedAccountText(''), 2500);
  };

  const handleCheckoutCart = async (e) => {
    e.preventDefault();
    if (!user) {
      openAuthModal('login', 'Masuk / Daftar Sebelum Checkout');
      return;
    }
    if (cart.length === 0) return;

    if (!user.fullAddress || !user.phone) {
      setDashboardTab('account');
      setNotifModal({
        open: true,
        title: 'Lengkapi Alamat Pengiriman',
        message:
          'Mohon lengkapi <strong>Nama Lengkap, Nomor Telepon, dan Alamat Lengkap</strong> pada tab Pengaturan Akun terlebih dahulu sebelum menyelesaikan pesanan.',
        waLink: null,
        accent: 'blue'
      });
      return;
    }

    const orderCode = 'ORD-FT-' + Math.floor(100000 + Math.random() * 900000);
    const trxId = 'TRX-' + Math.floor(10000 + Math.random() * 90000);
    const totalUnits = cart.reduce((acc, item) => acc + item.qty, 0);
    const orderTotalAmount = cart.reduce((acc, item) => acc + (item.unitPrice || 0) * item.qty, 0);
    const summaryText = cart
      .map((item) => `${item.qty}x ${item.name} (${item.size} @ ${formatRupiah(item.unitPrice || 0)})`)
      .join(', ');

    const isBankTransfer =
      checkoutPaymentMethod === 'Transfer Bank BCA' || checkoutPaymentMethod === 'Transfer Bank Mandiri';

    const newTrx = {
      id: trxId,
      orderCode,
      date: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }),
      type: 'Pemesanan Langsung Website',
      summary: summaryText,
      items: [...cart],
      tirePhotos: [],
      totalQty: totalUnits,
      totalAmount: orderTotalAmount,
      pic: user.name,
      phone: user.phone,
      shippingAddress: user.fullAddress,
      company: user.company,
      paymentMethod: checkoutPaymentMethod,
      transferSender: isBankTransfer ? transferSenderName.trim() || user.name : '',
      notes: checkoutNotes.trim(),
      adminNote: '',
      channel: isSupabaseConfigured() ? 'Supabase Cloud Sync' : 'Transaksi Langsung Website',
      status: isBankTransfer ? 'Menunggu Verifikasi Transfer Admin' : 'Menunggu Verifikasi Admin'
    };

    setTransactions((prev) => [newTrx, ...prev]);
    setCart([]);
    setCheckoutNotes('');
    setDashboardTab('orders');

    await saveTransactionToSupabase(newTrx, user.email);

    setNotifModal({
      open: true,
      title: 'Pesanan Berhasil Dicatat!',
      message: `Kode Pesanan Anda <strong>${orderCode}</strong> (Total: <strong>${formatRupiah(
        orderTotalAmount
      )}</strong>) dengan metode pembayaran <strong>${checkoutPaymentMethod}</strong> telah tercatat. Pantau status verifikasi admin (<strong>Diterima</strong>, <strong>Ditolak</strong>, atau <strong>Barang Habis</strong>) secara transparan di Dashboard Anda.`,
      waLink: null,
      accent: 'emerald'
    });
  };

  const buildProductWhatsAppUrl = (product, size, qty) => {
    const unitPrice = getProductPrice(product, size);
    const totalPrice = unitPrice * qty;
    const customerInfo = user
      ? `• Nama PIC: ${user.name}\n• Perusahaan: ${user.company || '-'}\n`
      : '';

    const waText =
      `Halo Tim FORKTIRE PRO,\n\n` +
      `Saya ingin menanyakan informasi & kerja sama pengadaan produk ban forklift berikut:\n` +
      customerInfo +
      `• Nama Produk: ${product.name} (${product.code})\n` +
      `• Kategori Ban: ${product.category}\n` +
      `• Kecocokan Forklift: ${product.fuelCompatibility.join(', ')}\n` +
      `• Ukuran Ban: ${size}\n` +
      `• Jumlah Kebutuhan: ${qty} Unit\n` +
      `• Estimasi Harga: ${formatRupiah(unitPrice)} / unit (Total: ${formatRupiah(totalPrice)})\n\n` +
      `Mohon informasi ketersediaan stok dan penawaran produk ini. Terima kasih.`;

    return buildWhatsAppLink(waText);
  };

  const handleSubmitFuelTradeIn = async (e) => {
    e.preventDefault();
    const processFuelSubmission = async (activeUser) => {
      const orderCode = 'TRD-BBM-' + Math.floor(100000 + Math.random() * 900000);
      const trxId = 'TRX-' + Math.floor(10000 + Math.random() * 90000);
      const summary = `Tukar Tambah Armada Forklift ${fuelChoice} (${fuelUnitCount} Unit • ${fuelCapacity}) -> Ban ${fuelTargetTire}`;

      const newTrx = {
        id: trxId,
        orderCode,
        date: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }),
        type: `Tukar Tambah Bahan Bakar (${fuelChoice})`,
        summary,
        items: [],
        tirePhotos: [],
        totalQty: Number(fuelUnitCount) || 1,
        pic: activeUser.name,
        phone: activeUser.phone || '-',
        shippingAddress: activeUser.fullAddress || '-',
        company: activeUser.company || '',
        paymentMethod: 'Tukar Tambah Armada (Evaluasi Admin)',
        transferSender: '',
        notes: fuelNotes.trim(),
        adminNote: '',
        channel: isSupabaseConfigured() ? 'Supabase Cloud Sync' : 'Transaksi Langsung Website',
        status: 'Menunggu Verifikasi Admin'
      };

      setTransactions((prev) => [newTrx, ...prev]);
      setFuelNotes('');
      await saveTransactionToSupabase(newTrx, activeUser.email);
      setDashboardTab('orders');
      navigateTo('dashboard');

      setNotifModal({
        open: true,
        title: 'Pengajuan Tukar Tambah Terkirim!',
        message: `Kode Pengajuan <strong>${orderCode}</strong> untuk tukar tambah <strong>${fuelUnitCount} unit Forklift ${fuelChoice} (${fuelCapacity})</strong> ke ban <strong>${fuelTargetTire}</strong> telah tercatat di Dashboard Anda.`,
        waLink: null,
        accent: 'emerald'
      });
    };

    if (!user) {
      setPendingAction(() => (u) => processFuelSubmission(u));
      openAuthModal('login', 'Masuk / Daftar untuk Tukar Tambah Armada');
    } else {
      await processFuelSubmission(user);
    }
  };

  const handleUsedTirePhotoUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setUsedTirePhotoError('');
    const remainingSlots = 4 - usedTirePhotos.length;
    if (remainingSlots <= 0) {
      setUsedTirePhotoError('Maksimal 4 foto kondisi ban yang dapat diunggah.');
      e.target.value = '';
      return;
    }

    const validImageFiles = files.filter((file) => file.type.startsWith('image/'));
    if (validImageFiles.length !== files.length) {
      setUsedTirePhotoError('Hanya file gambar (JPG, PNG, WEBP) yang diperbolehkan.');
    }

    const filesToProcess = validImageFiles.slice(0, remainingSlots);
    filesToProcess.forEach((file) => {
      if (file.size > 5 * 1024 * 1024) {
        setUsedTirePhotoError('Ukuran setiap foto maksimal 5 MB.');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        setUsedTirePhotos((prev) => {
          if (prev.length >= 4) return prev;
          return [
            ...prev,
            {
              id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
              kind: 'used_tire_photo',
              name: file.name,
              dataUrl: reader.result
            }
          ];
        });
      };
      reader.readAsDataURL(file);
    });

    e.target.value = '';
  };

  const removeUsedTirePhoto = (photoId) => {
    setUsedTirePhotos((prev) => prev.filter((p) => p.id !== photoId));
    setUsedTirePhotoError('');
  };

  const handleSubmitBuyUsedTires = async (e) => {
    e.preventDefault();
    const processSubmission = async (activeUser) => {
      const orderCode = 'BUY-BKS-' + Math.floor(100000 + Math.random() * 900000);
      const trxId = 'TRX-' + Math.floor(10000 + Math.random() * 90000);
      const photoInfo = usedTirePhotos.length > 0 ? ` • ${usedTirePhotos.length} Foto Kondisi Terlampir` : '';
      const summary = `Jual Ban Bekas (${usedTireQty} Unit • ${usedTireCategory}) - ${usedTireCondition}${photoInfo}`;
      const uploadedPhotosSnapshot = [...usedTirePhotos];

      const newTrx = {
        id: trxId,
        orderCode,
        date: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }),
        type: 'Jual Ban Bekas Kami Beli',
        summary,
        items: uploadedPhotosSnapshot,
        tirePhotos: uploadedPhotosSnapshot,
        totalQty: Number(usedTireQty) || 1,
        pic: activeUser.name,
        phone: activeUser.phone || '-',
        shippingAddress: activeUser.fullAddress || '-',
        company: activeUser.company || '',
        paymentMethod: 'Pembelian Ban Bekas oleh FORKTIRE PRO',
        transferSender: '',
        notes: usedTireNotes.trim(),
        adminNote: '',
        channel: isSupabaseConfigured() ? 'Supabase Cloud Sync' : 'Transaksi Langsung Website',
        status: 'Menunggu Verifikasi Admin'
      };

      setTransactions((prev) => [newTrx, ...prev]);
      setUsedTirePhotos([]);
      setUsedTirePhotoError('');
      await saveTransactionToSupabase(newTrx, activeUser.email);
      setDashboardTab('orders');
      navigateTo('dashboard');

      setNotifModal({
        open: true,
        title: 'Penawaran Jual Ban Bekas Terkirim!',
        message: `Kode Pengajuan <strong>${orderCode}</strong> untuk penawaran <strong>${usedTireQty} ban bekas</strong>${
          uploadedPhotosSnapshot.length > 0
            ? ` beserta <strong>${uploadedPhotosSnapshot.length} foto kondisi ban</strong>`
            : ''
        } telah tercatat di Dashboard. Tim Admin akan segera mengecek kondisi ban dan menjadwalkan penjemputan.`,
        waLink: null,
        accent: 'emerald'
      });
    };

    if (!user) {
      setPendingAction(() => (u) => processSubmission(u));
      openAuthModal('login', 'Masuk / Daftar untuk Jual Ban Bekas');
    } else {
      await processSubmission(user);
    }
  };

  // =========================================================================
  // FILTERED PRODUCTS LIST
  // =========================================================================
  const filteredProducts = TIRE_PRODUCTS.filter((prod) => {
    const q = filters.query.toLowerCase();
    const matchQuery =
      !q ||
      prod.name.toLowerCase().includes(q) ||
      prod.code.toLowerCase().includes(q) ||
      prod.tagline.toLowerCase().includes(q) ||
      prod.category.toLowerCase().includes(q) ||
      prod.sizes.some((s) => s.toLowerCase().includes(q)) ||
      prod.fuelCompatibility.some((f) => f.toLowerCase().includes(q));

    const matchFuel = filters.fuelType === 'ALL' || prod.fuelCompatibility.includes(filters.fuelType);
    const matchType = filters.tireType === 'ALL' || prod.category === filters.tireType;
    const matchSize = filters.size === 'ALL' || prod.sizes.includes(filters.size);

    return matchQuery && matchFuel && matchType && matchSize;
  });

  const totalCartQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalCartAmount = cart.reduce((sum, item) => sum + (item.unitPrice || 0) * item.qty, 0);

  // =========================================================================
  // STATUS BADGE HELPER UNTUK KEPUTUSAN ADMIN SUPABASE
  // =========================================================================
  const getStatusBadgeStyle = (statusText = '') => {
    const s = statusText.toLowerCase();
    if (s.includes('diterima') || s.includes('selesai') || s.includes('terjadwal')) {
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    }
    if (s.includes('ditolak') || s.includes('batal')) {
      return 'bg-red-50 text-brand-red border-red-200';
    }
    if (s.includes('habis') || s.includes('kosong') || s.includes('stok')) {
      return 'bg-amber-50 text-amber-800 border-amber-300';
    }
    return 'bg-blue-50 text-brand-royal border-blue-200';
  };

  // =========================================================================
  // RENDER KARTU PRODUK BAN (Tombol Detail Produk + Tombol Pesan ke Keranjang)
  // =========================================================================
  const renderProductCard = (product) => {
    const mainImg = product.images?.[0]?.url || FALLBACK_IMG;
    const activeCardSize = cardSelectedSizes[product.id] || product.defaultSize;
    const activeCardPrice = getProductPrice(product, activeCardSize);

    return (
      <div
        key={product.id}
        className="tire-card-hover bg-white rounded-3xl border border-slate-200 overflow-hidden flex flex-col justify-between shadow-xs group"
      >
        <div>
          <div onClick={() => openProductDetail(product.id)} className="relative h-56 bg-slate-900 overflow-hidden cursor-pointer">
            <img
              src={mainImg}
              alt={product.name}
              onError={(e) => {
                e.currentTarget.src = FALLBACK_IMG;
              }}
              className="w-full h-full object-cover bento-img-zoom opacity-95"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/85 via-transparent to-black/20" />

            <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-brand-red text-white text-[10px] font-extrabold uppercase tracking-wider shadow">
                {product.badge}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-white/95 text-brand-blue text-[11px] font-extrabold shadow">
                {product.category}
              </span>
            </div>

            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs">
              <span className="font-mono font-bold text-blue-200">{product.code}</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/50 backdrop-blur-xs text-[11px] font-semibold">
                {product.images.length} Foto
              </span>
            </div>
          </div>

          <div className="p-6">
            <div className="flex flex-wrap gap-1.5 mb-2.5">
              {product.fuelCompatibility.map((fuel) => (
                <span
                  key={fuel}
                  className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold ${
                    fuel === 'Elektrik'
                      ? 'bg-blue-50 text-brand-royal border border-blue-200'
                      : fuel === 'LPG'
                      ? 'bg-red-50 text-brand-red border border-red-200'
                      : 'bg-slate-100 text-brand-blue border border-slate-300'
                  }`}
                >
                  {fuel}
                </span>
              ))}
            </div>

            <h3
              onClick={() => openProductDetail(product.id)}
              className="font-display font-bold text-xl text-brand-blue group-hover:text-brand-royal transition cursor-pointer"
            >
              {product.name}
            </h3>
            <p className="text-xs text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">{product.tagline}</p>

            {/* Harga Ban Otomatis Sesuai Ukuran yang Dipilih */}
            <div className="mt-3 pt-3 border-t border-slate-100 flex items-baseline justify-between gap-2">
              <div>
                <span className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  Harga Ukuran {activeCardSize}
                </span>
                <span className="font-display font-bold text-lg text-brand-red">
                  {formatRupiah(activeCardPrice)}
                </span>
              </div>
              <span className="text-[11px] font-semibold text-slate-400">/ unit</span>
            </div>

            <div className="mt-3 pt-3 border-t border-slate-100">
              <span className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1.5">
                Pilih Ukuran Tersedia:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {product.sizes.map((sz) => {
                  const isSelected = sz === activeCardSize;
                  return (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setCardSelectedSizes((prev) => ({ ...prev, [product.id]: sz }))}
                      className={`px-2 py-0.5 rounded font-mono text-[11px] font-bold transition ${
                        isSelected
                          ? 'bg-brand-blue text-white shadow-xs'
                          : 'bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-brand-royal'
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Tombol Detail Produk & Tombol Pesan (Masuk Keranjang) */}
        <div className="px-6 pb-6 pt-1 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => openProductDetail(product.id)}
            className="py-2.5 px-3 rounded-xl bg-brand-blue hover:bg-brand-royal text-white font-bold text-xs transition flex items-center justify-center gap-1.5"
          >
            <span>Detail Produk</span>
          </button>
          <button
            type="button"
            onClick={() => addToCart(product.id, activeCardSize, 1)}
            className="py-2.5 px-3 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-bold text-xs transition flex items-center justify-center gap-1.5 shadow-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.3" viewBox="0 0 24 24">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            <span>Pesan</span>
          </button>
        </div>
      </div>
    );
  };

  // =========================================================================
  // MAIN RENDER
  // =========================================================================
  const selectedProduct = TIRE_PRODUCTS.find((p) => p.id === selectedProductId) || TIRE_PRODUCTS[0];
  const allSizes = ['6.00-9', '7.00-12', '18x7-8', '28x9-15', '8.25-15', '6.50-10', '16x6-10.5', '10.00-20', '300-15', '12.00-20'];

  const bentoStatementImg = resolveBentoImage(BENTO_GRID_IMAGES.card0Statement);
  const bentoProducts = [
    { product: TIRE_PRODUCTS[0], img: resolveBentoImage(BENTO_GRID_IMAGES.card1) },
    { product: TIRE_PRODUCTS[1], img: resolveBentoImage(BENTO_GRID_IMAGES.card2) },
    { product: TIRE_PRODUCTS[2], img: resolveBentoImage(BENTO_GRID_IMAGES.card3Featured) },
    { product: TIRE_PRODUCTS[3], img: resolveBentoImage(BENTO_GRID_IMAGES.card4) },
    { product: TIRE_PRODUCTS[4], img: resolveBentoImage(BENTO_GRID_IMAGES.card5) },
    { product: TIRE_PRODUCTS[5], img: resolveBentoImage(BENTO_GRID_IMAGES.card6) },
    { product: TIRE_PRODUCTS[6], img: resolveBentoImage(BENTO_GRID_IMAGES.card7) }
  ];

  const activeDetailPrice = getProductPrice(selectedProduct, detailSize);
  const activeDetailTotal = activeDetailPrice * Math.max(1, detailQty);
  const productWaUrl = buildProductWhatsAppUrl(selectedProduct, detailSize, Math.max(1, detailQty));

  return (
    <div className="bg-slate-50 text-slate-900 font-sans antialiased selection:bg-brand-red selection:text-white flex flex-col min-h-screen">
      {/* Custom Brand Design Tokens & Keyframes */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Chakra+Petch:ital,wght@0,600;0,700;1,700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        .font-sans { font-family: 'Plus Jakarta Sans', sans-serif; }
        .font-display { font-family: 'Chakra Petch', sans-serif; }
        .bg-brand-blue { background-color: #0B2545; }
        .text-brand-blue { color: #0B2545; }
        .border-brand-blue { border-color: #0B2545; }
        .from-brand-blue { --tw-gradient-from: #0B2545 var(--tw-gradient-from-position); --tw-gradient-to: rgb(11 37 69 / 0) var(--tw-gradient-to-position); --tw-gradient-stops: var(--tw-gradient-stops); }
        .bg-brand-royal { background-color: #1D4ED8; }
        .hover\\:bg-brand-royal:hover { background-color: #1D4ED8; }
        .text-brand-royal { color: #1D4ED8; }
        .hover\\:text-brand-royal:hover { color: #1D4ED8; }
        .border-brand-royal { border-color: #1D4ED8; }
        .hover\\:border-brand-royal:hover { border-color: #1D4ED8; }
        .to-brand-royal { --tw-gradient-to: #1D4ED8 var(--tw-gradient-to-position); }
        .bg-brand-red { background-color: #E11D48; }
        .hover\\:bg-brand-red:hover { background-color: #E11D48; }
        .text-brand-red { color: #E11D48; }
        .hover\\:text-brand-red:hover { color: #E11D48; }
        .border-brand-red { border-color: #E11D48; }
        .hover\\:border-brand-red:hover { border-color: #E11D48; }
        .from-brand-red { --tw-gradient-from: #E11D48 var(--tw-gradient-from-position); --tw-gradient-to: rgb(225 29 72 / 0) var(--tw-gradient-to-position); --tw-gradient-stops: var(--tw-gradient-stops); }
        .hover\\:bg-brand-redHover:hover { background-color: #BE123C; }
        .shadow-xs { box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05); }
        .backdrop-blur-xs { backdrop-filter: blur(4px); }
        .tire-card-hover { transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1); }
        .tire-card-hover:hover { transform: translateY(-6px); box-shadow: 0 22px 40px -12px rgba(11, 37, 69, 0.22); }
        .bento-img-zoom { transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1); }
        .group:hover .bento-img-zoom { transform: scale(1.07); }
        @keyframes slideDown { from { opacity: 0; transform: translateY(-12px); } to { opacity: 1; transform: translateY(0); } }
        .animate-slide-down { animation: slideDown 0.25s ease-out forwards; }
      `}</style>

      {/* =================================================================== */}
      {/* TOP UTILITY STRIP                                                   */}
      {/* =================================================================== */}
      <div className="bg-brand-blue text-white text-xs py-2 px-4 border-b border-blue-900">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-3">
            <span className="inline-flex items-center px-2 py-0.5 rounded bg-brand-red font-bold tracking-wider uppercase text-[10px]">
              INDUSTRIAL TIRE TECH
            </span>
            <span className="text-blue-100 hidden sm:inline">
              Standar Performa Ban Forklift Heavy-Duty &amp; Gratis Ongkir Jabodetabek
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <button
              type="button"
              onClick={() => navigateTo('trade-in', 'fuel')}
              className="hover:text-brand-red transition flex items-center gap-1.5 font-medium"
            >
              <span className="w-2 h-2 rounded-full bg-brand-red" />
              Tukar Tambah 3 Bahan Bakar &amp; Jual Ban Bekas Kami Beli
            </button>
          </div>
        </div>
      </div>

      {/* =================================================================== */}
      {/* MAIN NAVIGATION HEADER                                              */}
      {/* =================================================================== */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Brand Logo Resmi FORKTIRE INDUSTRIAL PRO */}
            <button type="button" onClick={() => navigateTo('home')} className="flex items-center text-left group focus:outline-none">
              <ForktireLogo variant="header" className="h-11 sm:h-12 w-auto" />
            </button>

            {/* Primary Navigation Links */}
            <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
              <button
                type="button"
                onClick={() => navigateTo('home')}
                className={`px-4 py-2.5 rounded-lg text-sm font-bold transition ${
                  activePage === 'home' ? 'bg-blue-50 text-brand-royal' : 'text-slate-700 hover:text-brand-royal hover:bg-blue-50'
                }`}
              >
                Beranda
              </button>
              <button
                type="button"
                onClick={() => navigateTo('products')}
                className={`px-4 py-2.5 rounded-lg text-sm font-bold transition flex items-center gap-1.5 ${
                  activePage === 'products' || activePage === 'product-detail'
                    ? 'bg-blue-50 text-brand-royal'
                    : 'text-slate-700 hover:text-brand-royal hover:bg-blue-50'
                }`}
              >
                <span>Produk</span>
                <span className="px-1.5 py-0.5 text-[10px] bg-blue-100 text-brand-royal rounded-md font-extrabold">24 Seri</span>
              </button>
              <button
                type="button"
                onClick={() => navigateTo('trade-in')}
                className={`px-4 py-2.5 rounded-lg text-sm font-bold transition flex items-center gap-1.5 ${
                  activePage === 'trade-in' ? 'bg-blue-50 text-brand-royal' : 'text-slate-700 hover:text-brand-royal hover:bg-blue-50'
                }`}
              >
                <span>Layanan</span>
                <span className="px-1.5 py-0.5 text-[10px] bg-red-100 text-brand-red rounded-md font-extrabold">
                  3 BBM &amp; Beli Bekas
                </span>
              </button>
              <button
                type="button"
                onClick={() => navigateTo('about')}
                className={`px-4 py-2.5 rounded-lg text-sm font-bold transition ${
                  activePage === 'about' ? 'bg-blue-50 text-brand-royal' : 'text-slate-700 hover:text-brand-royal hover:bg-blue-50'
                }`}
              >
                Tentang Kami
              </button>
            </nav>

            {/* Right Controls: Search Icon, Cart Icon, & Auth/Dashboard */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              {/* Top Search Button */}
              <button
                type="button"
                onClick={() => setSearchOpen((prev) => !prev)}
                title="Cari untuk Ban Kebutuhan"
                className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-blue-50 hover:bg-brand-royal text-brand-blue hover:text-white border border-blue-200 transition font-semibold text-sm shadow-xs"
              >
                <svg className="w-5 h-5 text-brand-red" fill="none" stroke="currentColor" strokeWidth="2.3" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                <span className="hidden lg:inline">Cari</span>
              </button>

              {/* Cart Icon Button */}
              <button
                type="button"
                onClick={() => {
                  if (!user) {
                    setPendingAction(() => () => {
                      setDashboardTab('cart');
                      navigateTo('dashboard');
                    });
                    openAuthModal('login', 'Masuk / Daftar untuk Membuka Keranjang');
                  } else {
                    setDashboardTab('cart');
                    navigateTo('dashboard');
                  }
                }}
                title="Keranjang Pesanan"
                className="relative p-2.5 rounded-xl bg-slate-100 hover:bg-brand-blue text-brand-blue hover:text-white border border-slate-200 transition"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                  <circle cx="9" cy="21" r="1" />
                  <circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                </svg>
                {totalCartQty > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-brand-red text-white text-[10px] font-extrabold flex items-center justify-center shadow">
                    {totalCartQty}
                  </span>
                )}
              </button>

              {/* Auth / Dashboard Button */}
              {user ? (
                <button
                  type="button"
                  onClick={() => {
                    setDashboardTab('orders');
                    navigateTo('dashboard');
                  }}
                  className="px-3.5 py-2 rounded-xl bg-brand-blue hover:bg-brand-royal text-white text-xs sm:text-sm font-bold flex items-center gap-2 shadow transition"
                >
                  <span className="w-6 h-6 rounded-full bg-brand-red text-white flex items-center justify-center text-xs font-extrabold">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                  <span className="hidden sm:inline max-w-[120px] truncate">{user.name}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => openAuthModal('login')}
                  className="px-4 py-2.5 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-bold text-sm shadow-md shadow-red-600/20 transition flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.3" viewBox="0 0 24 24">
                    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                    <polyline points="10 17 15 12 10 7" />
                    <line x1="15" y1="12" x2="3" y2="12" />
                  </svg>
                  <span>Masuk / Daftar</span>
                </button>
              )}

              {/* Mobile Hamburger */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="md:hidden p-2.5 rounded-xl border border-slate-200 text-brand-blue hover:bg-slate-100"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* EXPANDABLE TOP SEARCH PANEL */}
        {searchOpen && (
          <div className="bg-brand-blue text-white border-t border-blue-800 shadow-2xl animate-slide-down">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <span className="w-3 h-3 rounded-full bg-brand-red animate-pulse" />
                  <h3 className="font-display font-bold text-lg sm:text-xl tracking-wide uppercase">
                    Cari untuk Ban Kebutuhan Anda
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="text-blue-200 hover:text-white text-sm font-semibold flex items-center gap-1"
                >
                  <span>Tutup</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <form onSubmit={handleTopSearchSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                <div className="lg:col-span-2">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-blue-200 mb-1">
                    Kata Kunci / Kode / Ukuran Ban
                  </label>
                  <input
                    type="text"
                    value={topSearchQuery}
                    onChange={(e) => setTopSearchQuery(e.target.value)}
                    placeholder="Contoh: 6.00-9, 7.00-12, Solidace, Non-Marking..."
                    className="w-full px-4 py-3 rounded-xl bg-white text-slate-900 font-medium text-sm focus:ring-2 focus:ring-brand-red outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-blue-200 mb-1">
                    Jenis Bahan Bakar Forklift
                  </label>
                  <select
                    value={topSearchFuel}
                    onChange={(e) => setTopSearchFuel(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-xl bg-white text-slate-900 font-semibold text-sm focus:ring-2 focus:ring-brand-red outline-none"
                  >
                    <option value="ALL">Semua Bahan Bakar</option>
                    <option value="Elektrik">Forklift Elektrik (Battery)</option>
                    <option value="LPG">Forklift LPG / Gas</option>
                    <option value="Diesel">Forklift Diesel / Solar</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-blue-200 mb-1">
                    Tipe Konstruksi Ban
                  </label>
                  <select
                    value={topSearchType}
                    onChange={(e) => setTopSearchType(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-xl bg-white text-slate-900 font-semibold text-sm focus:ring-2 focus:ring-brand-red outline-none"
                  >
                    <option value="ALL">Semua Tipe Ban</option>
                    <option value="Solid">Solid Tire (Ban Mati)</option>
                    <option value="Pneumatic">Pneumatic (Ban Angin)</option>
                    <option value="Non-Marking">Non-Marking (Anti Bekas)</option>
                    <option value="Press-On">Press-On Band</option>
                  </select>
                </div>

                <div className="flex items-end">
                  <button
                    type="submit"
                    className="w-full py-3 px-5 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-bold text-sm uppercase tracking-wider shadow-lg transition flex items-center justify-center gap-2"
                  >
                    <span>Temukan Ban</span>
                  </button>
                </div>
              </form>

              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
                <span className="text-blue-200 font-semibold">Pencarian Cepat Ukuran Populer:</span>
                {['6.00-9', '7.00-12', '28x9-15', '18x7-8', '8.25-15'].map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => quickSearchSize(sz)}
                    className="px-2.5 py-1 rounded-lg bg-blue-900/80 hover:bg-brand-red text-white font-semibold transition"
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* MOBILE NAVIGATION DRAWER */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="block w-full text-left px-4 py-3 rounded-xl font-bold text-brand-blue hover:bg-blue-50"
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => navigateTo('products')}
              className="block w-full text-left px-4 py-3 rounded-xl font-bold text-brand-blue hover:bg-blue-50"
            >
              Ban (24 Seri Produk)
            </button>
            <button
              type="button"
              onClick={() => navigateTo('trade-in')}
              className="block w-full text-left px-4 py-3 rounded-xl font-bold text-brand-red hover:bg-red-50"
            >
              Layanan Tukar Tambah &amp; Jual Ban Bekas
            </button>
            <button
              type="button"
              onClick={() => navigateTo('about')}
              className="block w-full text-left px-4 py-3 rounded-xl font-bold text-brand-blue hover:bg-blue-50"
            >
              Tentang Kami
            </button>
          </div>
        )}
      </header>

      {/* =================================================================== */}
      {/* MAIN DYNAMIC VIEWPORT                                               */}
      {/* =================================================================== */}
      <main className="flex-grow">
        {/* ================================================================= */}
        {/* 1. HALAMAN BERANDA (HOME)                                         */}
        {/* ================================================================= */}
        {activePage === 'home' && (
          <>
            {/* HERO BANNER: 100% FULL-SCREEN AUTO-SLIDING BACKGROUND IMAGE */}
            <section className="relative w-full min-h-[calc(100vh-5rem)] flex items-center text-white overflow-hidden bg-brand-blue">
              <div
                className="absolute inset-0 w-full h-full flex transition-transform duration-1000 ease-in-out z-0"
                style={{ transform: `translateX(-${heroSlideIndex * 100}%)` }}
              >
                {HERO_SLIDES.map((slide, idx) => (
                  <div key={idx} className="relative min-w-full w-full h-full shrink-0">
                    <img
                      src={slide.image}
                      alt={slide.caption}
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_IMG;
                      }}
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0B2545]/95 via-[#0B2545]/80 to-[#0B2545]/45" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/80 via-transparent to-[#0B2545]/30" />
                  </div>
                ))}
              </div>

              <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
                <div className="max-w-3xl space-y-6">
                  <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 border border-white/25 backdrop-blur-md">
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-red animate-pulse" />
                    <span className="text-xs font-bold tracking-widest uppercase text-white">
                      Next-Gen Industrial Forklift Tires
                    </span>
                  </div>

                  <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.06] tracking-tight drop-shadow-md">
                    PERFORMA MAKSIMAL <br />
                    <span className="text-brand-red">BAN FORKLIFT</span> &amp; <br />
                    TUKAR TAMBAH TERPADU
                  </h1>

                  <p className="text-base sm:text-lg lg:text-xl text-blue-100 max-w-2xl leading-relaxed">
                    Rekayasa kompon ban presisi untuk forklift <strong className="text-white">Elektrik, LPG, dan Diesel</strong>.
                    Pesan langsung di website dengan <strong className="text-white">Gratis Ongkir Jabodetabek</strong> (COD &amp;
                    Transfer Bank) serta layanan jual ban bekas kami beli.
                  </p>

                  {/* Quick Search Bar */}
                  <div className="bg-white p-2.5 rounded-2xl shadow-2xl max-w-2xl flex flex-col sm:flex-row gap-2">
                    <div className="flex-grow flex items-center px-3 gap-2.5">
                      <svg className="w-5 h-5 text-brand-red shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.3-4.3" />
                      </svg>
                      <input
                        type="text"
                        value={topSearchQuery}
                        onChange={(e) => setTopSearchQuery(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            setFilters((prev) => ({ ...prev, query: topSearchQuery }));
                            navigateTo('products');
                          }
                        }}
                        placeholder="Cari untuk ban kebutuhan (misal: 6.00-9, Elektrik, Non-Marking)..."
                        className="w-full py-2.5 text-slate-900 text-sm font-medium outline-none bg-transparent"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setFilters((prev) => ({ ...prev, query: topSearchQuery }));
                        navigateTo('products');
                      }}
                      className="px-7 py-3 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-bold text-sm uppercase tracking-wider transition shrink-0 shadow-md"
                    >
                      Cari Ban
                    </button>
                  </div>

                  {/* Action CTAs */}
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => navigateTo('products')}
                      className="px-7 py-4 rounded-xl bg-brand-royal hover:bg-blue-600 text-white font-bold text-sm flex items-center gap-2 shadow-xl transition"
                    >
                      <span>Jelajahi 24 Seri Ban</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTo('trade-in')}
                      className="px-7 py-4 rounded-xl bg-white/15 hover:bg-white hover:text-brand-blue text-white border border-white/30 backdrop-blur-xs font-bold text-sm transition"
                    >
                      Tukar Tambah &amp; Jual Ban Bekas
                    </button>
                  </div>
                </div>
              </div>

              {/* Bottom Slide Indicators */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 bg-brand-blue/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/15">
                {HERO_SLIDES.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setHeroSlideIndex(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      idx === heroSlideIndex ? 'w-8 bg-brand-red' : 'w-2.5 bg-white/40 hover:bg-white/70'
                    }`}
                  />
                ))}
              </div>
            </section>

            {/* BENTO GRID GAMBAR BAN FORKLIFT */}
            <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-3 sm:gap-4">
                  {/* LEFT HALF */}
                  <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    {/* 1. Statement Card (Mendukung Gambar Latar Custom) */}
                    <div className="group relative overflow-hidden bg-[#06152B] text-white p-7 sm:p-8 flex flex-col justify-between min-h-[250px] sm:min-h-[270px] border-t-4 border-brand-red">
                      <img
                        src={bentoStatementImg.src}
                        alt="FORKTIRE Lineup Ban Forklift"
                        onError={(e) => handleBentoImgError(e, bentoStatementImg.fallback)}
                        className="absolute inset-0 w-full h-full object-cover bento-img-zoom opacity-25"
                      />
                      <div className="absolute inset-0 bg-gradient-to-br from-[#06152B]/95 via-[#06152B]/85 to-[#06152B]/75" />
                      <h2 className="relative z-10 font-display font-bold text-2xl sm:text-3xl leading-snug tracking-tight">
                        Sesuai dengan kebutuhan Anda dalam kondisi apa pun
                      </h2>
                      <div className="relative z-10 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-300 pt-4">
                        <span className="w-2 h-2 rounded-full bg-brand-red" />
                        <span>FORKTIRE LINEUP &bull; 24 SERI</span>
                      </div>
                    </div>

                    {/* 2. Top-Middle Image Card */}
                    <div
                      onClick={() => openProductDetail(bentoProducts[0].product.id)}
                      className="group relative overflow-hidden cursor-pointer min-h-[250px] sm:min-h-[270px] bg-slate-900"
                    >
                      <img
                        src={bentoProducts[0].img.src}
                        alt={bentoProducts[0].product.name}
                        onError={(e) => handleBentoImgError(e, bentoProducts[0].img.fallback)}
                        className="w-full h-full object-cover bento-img-zoom opacity-90"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
                      <div className="absolute bottom-0 inset-x-0 p-5 text-white">
                        <h3 className="font-display italic font-bold text-xl tracking-wide uppercase">
                          {bentoProducts[0].product.name}
                        </h3>
                        <p className="text-xs text-slate-200 mt-1 line-clamp-2">{bentoProducts[0].product.tagline}</p>
                        <div className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-white group-hover:text-brand-red transition">
                          <span>Pelajari Selengkapnya</span>
                          <span className="w-5 h-5 rounded-full bg-white text-brand-blue group-hover:bg-brand-red group-hover:text-white flex items-center justify-center transition">
                            &rarr;
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* 3. Middle-Left Wide Image Card */}
                    <div
                      onClick={() => openProductDetail(bentoProducts[1].product.id)}
                      className="sm:col-span-2 group relative overflow-hidden cursor-pointer min-h-[260px] sm:min-h-[290px] bg-slate-900"
                    >
                      <img
                        src={bentoProducts[1].img.src}
                        alt={bentoProducts[1].product.name}
                        onError={(e) => handleBentoImgError(e, bentoProducts[1].img.fallback)}
                        className="w-full h-full object-cover bento-img-zoom opacity-90"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
                      <div className="absolute bottom-0 inset-x-0 p-6 text-white">
                        <h3 className="font-display italic font-bold text-2xl tracking-wide uppercase">
                          {bentoProducts[1].product.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-200 mt-1 max-w-lg">{bentoProducts[1].product.tagline}</p>
                        <div className="mt-3.5 inline-flex items-center gap-2 text-xs font-bold text-white group-hover:text-brand-red transition">
                          <span>Pelajari Selengkapnya</span>
                          <span className="w-5 h-5 rounded-full bg-white text-brand-blue group-hover:bg-brand-red group-hover:text-white flex items-center justify-center transition">
                            &rarr;
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* RIGHT HALF (Featured 2x2 Card) */}
                  <div
                    onClick={() => openProductDetail(bentoProducts[2].product.id)}
                    className="lg:col-span-2 group relative overflow-hidden cursor-pointer min-h-[380px] lg:min-h-[576px] bg-slate-900"
                  >
                    <img
                      src={bentoProducts[2].img.src}
                      alt={bentoProducts[2].product.name}
                      onError={(e) => handleBentoImgError(e, bentoProducts[2].img.fallback)}
                      className="w-full h-full object-cover bento-img-zoom opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/15" />

                    <div className="absolute top-5 left-5 w-11 h-11 rounded-xl bg-brand-royal/90 backdrop-blur-xs text-white flex items-center justify-center shadow-lg">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                        <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
                      </svg>
                    </div>

                    <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 text-white">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-display italic font-bold text-2xl sm:text-3xl tracking-wide uppercase">
                          {bentoProducts[2].product.name}
                        </h3>
                        <span className="px-2 py-0.5 text-[10px] font-extrabold uppercase border border-white/60 rounded">
                          CLEAN SPEC
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-200 mt-1 max-w-md">{bentoProducts[2].product.tagline}</p>
                      <div className="mt-4 inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-white group-hover:text-brand-red transition">
                        <span>Pelajari Selengkapnya</span>
                        <span className="w-6 h-6 rounded-full bg-white text-brand-blue group-hover:bg-brand-red group-hover:text-white flex items-center justify-center transition">
                          &rarr;
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* BOTTOM ROW: 4 EQUAL CARDS */}
                  {bentoProducts.slice(3, 7).map(({ product: item, img }, idx) => (
                    <div
                      key={item.id}
                      onClick={() => openProductDetail(item.id)}
                      className="group relative overflow-hidden cursor-pointer min-h-[270px] sm:min-h-[290px] bg-slate-900"
                    >
                      <img
                        src={img.src}
                        alt={item.name}
                        onError={(e) => handleBentoImgError(e, img.fallback)}
                        className="w-full h-full object-cover bento-img-zoom opacity-90"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
                      {idx === 0 && (
                        <div className="absolute top-4 left-4 w-9 h-9 rounded-lg bg-brand-royal/90 text-white flex items-center justify-center">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                            <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
                          </svg>
                        </div>
                      )}
                      <div className="absolute bottom-0 inset-x-0 p-5 text-white">
                        <h3 className="font-display italic font-bold text-xl tracking-wide uppercase">{item.name}</h3>
                        <p className="text-xs text-slate-200 mt-1 line-clamp-2">{item.tagline}</p>
                        <div className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-white group-hover:text-brand-red transition">
                          <span>Pelajari Selengkapnya</span>
                          <span className="w-5 h-5 rounded-full bg-white text-brand-blue group-hover:bg-brand-red group-hover:text-white flex items-center justify-center transition">
                            &rarr;
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* KATALOG UNGGULAN (6 PRODUK BAN FORKLIFT PILIHAN) */}
            <section className="py-16 bg-white border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-royal">Katalog Unggulan</span>
                    <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-blue mt-1">
                      Produk Ban Forklift Pilihan
                    </h2>
                    <p className="text-sm text-slate-600 mt-1.5 max-w-2xl">
                      6 dari 24 seri ban forklift unggulan dengan standar ketahanan industri tinggi. Pilih ukuran yang sesuai dan klik{' '}
                      <strong>Pesan</strong> untuk memasukkan ke keranjang transaksi Anda.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateTo('products')}
                    className="px-5 py-3 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-bold text-sm transition self-start md:self-auto shadow-md"
                  >
                    Lihat Semua 24 Seri Ban &rarr;
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {TIRE_PRODUCTS.slice(0, 6).map((prod) => renderProductCard(prod))}
                </div>
              </div>
            </section>

            {/* GRATIS ONGKIR JABODETABEK (GAMBAR & KALIMAT DI BERANDA) */}
            <section className="py-14 bg-[#0B2545] bg-gradient-to-r from-[#0B2545] via-[#102E56] to-[#0B2545] text-white border-b-4 border-brand-red">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-5">
                    <div className="relative rounded-3xl overflow-hidden border-2 border-white/25 shadow-2xl bg-[#06152B]">
                      <img
                        src="/asset-bg/img3.jpeg"
                        alt="Armada Pengiriman Gratis Ongkir Jabodetabek FORKTIRE PRO"
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_IMG;
                        }}
                        className="w-full h-64 sm:h-72 object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#06152B]/90 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                        <span className="px-3 py-1 rounded-lg bg-brand-red text-white text-xs font-extrabold uppercase tracking-wider shadow">
                          ARMADA LOGISTIK RESMI
                        </span>
                        <span className="px-2.5 py-1 rounded-lg bg-white text-[#0B2545] text-[11px] font-extrabold shadow">
                          COD &amp; TRANSFER BANK
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-7 space-y-4">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-red text-white border border-rose-300/40 text-xs font-extrabold uppercase tracking-wider shadow-sm">
                      <span className="w-2 h-2 rounded-full bg-white" />
                      <span>Promo Pengiriman Wilayah Industri</span>
                    </div>
                    <h2 className="font-display font-bold text-3xl sm:text-4xl text-white leading-tight">
                      GRATIS ONGKIR JABODETABEK{' '}
                      <span className="inline-block mt-1 sm:mt-0 px-3 py-0.5 rounded-xl bg-white text-[#0B2545] shadow-sm">
                        100% TANPA BIAYA TAMBAHAN
                      </span>
                    </h2>
                    <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                      Nikmati layanan pengiriman langsung ke lokasi gudang, pabrik, atau kawasan industri Anda di seluruh wilayah{' '}
                      <strong className="text-white underline decoration-rose-400 decoration-2 underline-offset-4">
                        Jakarta, Bogor, Depok, Tangerang, dan Bekasi (Jabodetabek)
                      </strong>{' '}
                      tanpa biaya ongkos kirim. Mendukung pembayaran aman via{' '}
                      <strong className="text-white">COD (Cash on Delivery)</strong> maupun{' '}
                      <strong className="text-white">Transfer Bank BCA &amp; Mandiri</strong>.
                    </p>
                    <div className="flex flex-wrap gap-2.5 pt-1">
                      {['Jakarta', 'Bogor', 'Depok', 'Tangerang', 'Bekasi & Cikarang'].map((area) => (
                        <span
                          key={area}
                          className="px-3.5 py-1.5 rounded-xl bg-white text-[#0B2545] border border-white text-xs font-extrabold shadow-xs inline-flex items-center gap-1.5"
                        >
                          <span className="text-brand-red font-black">&#10003;</span>
                          <span>{area}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* LAYANAN TUKAR TAMBAH 3 JENIS BAHAN BAKAR & JUAL BAN BEKAS */}
            <section className="py-16 bg-slate-50 border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-red">Program Eksklusif Armada</span>
                    <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-blue mt-1">
                      Layanan Tukar Tambah 3 Bahan Bakar &amp; Jual Ban Bekas
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateTo('trade-in')}
                    className="px-5 py-3 rounded-xl bg-brand-blue hover:bg-brand-royal text-white font-bold text-sm transition self-start md:self-auto"
                  >
                    Ajukan Sekarang &rarr;
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="rounded-3xl p-6 bg-white border border-slate-200 hover:border-brand-royal transition flex flex-col justify-between shadow-xs">
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-blue-100 text-brand-royal flex items-center justify-center mb-5 font-bold">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                          <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
                        </svg>
                      </div>
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-brand-royal">Bahan Bakar #1</span>
                      <h3 className="font-display font-bold text-xl text-brand-blue mt-1">Forklift Elektrik</h3>
                      <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                        Tukar tambah paket ban Low-Rolling-Resistance &amp; Non-Marking khusus forklift baterai untuk efisiensi daya
                        maksimal.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateTo('trade-in', 'fuel')}
                      className="mt-6 w-full py-2.5 rounded-xl bg-slate-50 border border-slate-300 hover:border-brand-royal hover:text-brand-royal font-bold text-xs uppercase tracking-wider transition"
                    >
                      Pilih Tukar Tambah Elektrik
                    </button>
                  </div>

                  <div className="rounded-3xl p-6 bg-white border border-slate-200 hover:border-brand-red transition flex flex-col justify-between shadow-xs">
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-red-100 text-brand-red flex items-center justify-center mb-5 font-bold">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                          <path d="M12 2c.5 3.5 4 5.5 4 10a4 4 0 1 1-8 0c0-2.5 1.5-4.5 2.5-6 .5 1.5 1.5 2 1.5 2s.5-3.5 0-6z" />
                        </svg>
                      </div>
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-brand-red">Bahan Bakar #2</span>
                      <h3 className="font-display font-bold text-xl text-brand-blue mt-1">Forklift LPG / Gas</h3>
                      <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                        Program tukar tambah ban tahan panas (heat-dissipating) untuk forklift LPG operasional multi-shift indoor &amp;
                        outdoor.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateTo('trade-in', 'fuel')}
                      className="mt-6 w-full py-2.5 rounded-xl bg-slate-50 border border-slate-300 hover:border-brand-red hover:text-brand-red font-bold text-xs uppercase tracking-wider transition"
                    >
                      Pilih Tukar Tambah LPG
                    </button>
                  </div>

                  <div className="rounded-3xl p-6 bg-white border border-slate-200 hover:border-brand-blue transition flex flex-col justify-between shadow-xs">
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-brand-blue text-white flex items-center justify-center mb-5 font-bold">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                          <path d="M3 22V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" />
                          <path d="M15 10h2a2 2 0 0 1 2 2v5a2 2 0 0 0 4 0V9l-3-3" />
                        </svg>
                      </div>
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-brand-blue">Bahan Bakar #3</span>
                      <h3 className="font-display font-bold text-xl text-brand-blue mt-1">Forklift Diesel / Solar</h3>
                      <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                        Upgrade ban Heavy-Duty Pneumatic &amp; Solid lug dalam untuk forklift diesel kapasitas besar di medan kasar.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateTo('trade-in', 'fuel')}
                      className="mt-6 w-full py-2.5 rounded-xl bg-slate-50 border border-slate-300 hover:border-brand-blue hover:text-brand-blue font-bold text-xs uppercase tracking-wider transition"
                    >
                      Pilih Tukar Tambah Diesel
                    </button>
                  </div>

                  <div className="rounded-3xl p-6 bg-gradient-to-br from-brand-blue to-blue-950 text-white shadow-xl flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-brand-red/25 rounded-bl-full" />
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-brand-red text-white flex items-center justify-center mb-5">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                          <path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5" />
                          <path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12" />
                          <path d="m14 16-3 3 3 3" />
                        </svg>
                      </div>
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-red-300">Kami Beli Ban Bekas Anda</span>
                      <h3 className="font-display font-bold text-xl text-white mt-1">Jual Ban Bekas Kami Beli</h3>
                      <p className="text-sm text-blue-100 mt-2 leading-relaxed">
                        Punya stok ban forklift bekas di gudang? Unggah foto kondisi ban Anda untuk pengecekan tim kami dan jadwalkan
                        penjemputan.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateTo('trade-in', 'buy-used')}
                      className="mt-6 w-full py-2.5 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-bold text-xs uppercase tracking-wider transition shadow"
                    >
                      Jual Ban Bekas Sekarang
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* TENTANG KAMI (GAMBAR & KALIMAT DI BERANDA) */}
            <section className="py-16 sm:py-20 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                  <div className="lg:col-span-6">
                    <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-100">
                      <img
                        src="/asset-bg/img1.jpe"
                        alt="Tentang Kami FORKTIRE PRO Industrial Mobility"
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_IMG;
                        }}
                        className="w-full h-80 sm:h-[420px] object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/90 via-brand-blue/20 to-transparent" />
                      <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 text-white">
                        <span className="inline-block px-3 py-1 rounded-lg bg-brand-red text-[11px] font-extrabold uppercase tracking-wider mb-2">
                          15+ Tahun Rekayasa Ban Industri
                        </span>
                        <p className="font-display font-bold text-lg sm:text-xl leading-snug">
                          Standar Kualitas Global untuk Produktivitas Armada Gudang, Manufaktur &amp; Pelabuhan
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-6 space-y-5">
                    <div className="inline-flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-brand-red" />
                      <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-royal">Tentang Kami</span>
                    </div>

                    <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-blue leading-tight">
                      Mitra Terpercaya Solusi Ban Forklift &amp; Daur Ulang Industri
                    </h2>

                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                      <strong>FORKTIRE PRO</strong> hadir sebagai pusat penyedia 24 seri ban forklift berkinerja tinggi yang
                      dirancang khusus untuk menjawab tantangan operasional logistik modern. Dengan teknologi kompon karet berstandar
                      internasional, kami menyediakan solusi ban presisi untuk armada forklift{' '}
                      <strong>Elektrik, LPG, maupun Diesel</strong>.
                    </p>

                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                      Tidak hanya berfokus pada ketangguhan produk, kami juga mempelopori ekosistem industri berkelanjutan melalui
                      layanan <strong>tukar tambah 3 jenis bahan bakar</strong> serta pembelian kembali ban forklift bekas dari
                      perusahaan Anda.
                    </p>

                    <div className="grid grid-cols-3 gap-3 pt-2">
                      <div className="p-3.5 rounded-2xl bg-blue-50 border border-blue-100">
                        <div className="font-display font-bold text-xl text-brand-blue">24 Seri</div>
                        <div className="text-[11px] font-semibold text-slate-600">Katalog Lengkap</div>
                      </div>
                      <div className="p-3.5 rounded-2xl bg-red-50 border border-red-100">
                        <div className="font-display font-bold text-xl text-brand-red">3 BBM</div>
                        <div className="text-[11px] font-semibold text-slate-600">Elektrik • LPG • Diesel</div>
                      </div>
                      <div className="p-3.5 rounded-2xl bg-slate-100 border border-slate-200">
                        <div className="font-display font-bold text-xl text-brand-royal">ISO 9001</div>
                        <div className="text-[11px] font-semibold text-slate-600">Sertifikasi Mutu</div>
                      </div>
                    </div>

                    <div className="pt-3">
                      <button
                        type="button"
                        onClick={() => navigateTo('about')}
                        className="px-7 py-3.5 rounded-xl bg-brand-blue hover:bg-brand-royal text-white font-bold text-sm transition inline-flex items-center gap-2 shadow-lg"
                      >
                        <span>Selengkapnya Tentang Kami</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {/* ================================================================= */}
        {/* 2. HALAMAN BAN (24 SERI PRODUK + SIDEBAR FILTER)                  */}
        {/* ================================================================= */}
        {activePage === 'products' && (
          <>
            <section className="bg-brand-blue text-white py-12 border-b-4 border-brand-red">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <span className="inline-block px-3 py-1 rounded-full bg-brand-red text-xs font-extrabold uppercase tracking-wider mb-3">
                  24 Seri Industrial Tire Lineup
                </span>
                <h1 className="font-display font-bold text-3xl sm:text-5xl">Katalog Produk Ban Forklift</h1>
                <p className="text-blue-100 max-w-2xl mt-2 text-sm sm:text-base">
                  Pilih dari 24 seri ban forklift berstandar industri untuk armada Elektrik, LPG, maupun Diesel. Pilih ukuran ban
                  untuk melihat harga terbaru lalu klik <strong>Pesan</strong> untuk memasukkan ke keranjang.
                </p>
              </div>
            </section>

            <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* SIDEBAR FILTER */}
                <aside className="lg:col-span-3 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-6 lg:sticky lg:top-24">
                  <div className="border-b border-slate-100 pb-4">
                    <div className="flex items-center gap-2 text-brand-red text-xs font-extrabold uppercase tracking-wider mb-1">
                      <span className="w-2 h-2 rounded-full bg-brand-red" />
                      <span>Filter Presisi</span>
                    </div>
                    <h2 className="font-display font-bold text-xl text-brand-blue">Cari untuk Ban Kebutuhan</h2>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 uppercase mb-1.5">
                      Kata Kunci / Kode / Ukuran
                    </label>
                    <input
                      type="text"
                      value={filters.query}
                      onChange={(e) => setFilters((prev) => ({ ...prev, query: e.target.value }))}
                      placeholder="Misal: 6.00-9, Solidace..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-brand-royal outline-none text-sm font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 uppercase mb-2">Bahan Bakar Forklift</label>
                    <div className="space-y-1.5">
                      {['ALL', 'Elektrik', 'LPG', 'Diesel'].map((fuel) => {
                        const active = filters.fuelType === fuel;
                        const label = fuel === 'ALL' ? 'Semua Bahan Bakar' : `Forklift ${fuel}`;
                        return (
                          <button
                            key={fuel}
                            type="button"
                            onClick={() => setFilters((prev) => ({ ...prev, fuelType: fuel }))}
                            className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-between ${
                              active
                                ? 'bg-brand-blue text-white shadow-xs'
                                : 'bg-slate-50 text-slate-700 hover:bg-blue-50 hover:text-brand-royal'
                            }`}
                          >
                            <span>{label}</span>
                            {active && <span className="w-2 h-2 rounded-full bg-brand-red" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 uppercase mb-2">Tipe Konstruksi Ban</label>
                    <select
                      value={filters.tireType}
                      onChange={(e) => setFilters((prev) => ({ ...prev, tireType: e.target.value }))}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 font-semibold text-xs outline-none"
                    >
                      <option value="ALL">Semua Tipe Ban</option>
                      <option value="Solid">Solid Resilient (Ban Mati)</option>
                      <option value="Pneumatic">Pneumatic (Ban Angin)</option>
                      <option value="Non-Marking">Non-Marking (Anti Bekas)</option>
                      <option value="Press-On">Press-On Band (Cushion)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 uppercase mb-2">Ukuran Velg / Ban</label>
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => setFilters((prev) => ({ ...prev, size: 'ALL' }))}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition ${
                          filters.size === 'ALL' ? 'bg-brand-red text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        Semua
                      </button>
                      {allSizes.map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setFilters((prev) => ({ ...prev, size: sz }))}
                          className={`px-2.5 py-1.5 rounded-lg font-mono text-[11px] font-bold transition ${
                            filters.size === sz ? 'bg-brand-red text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="w-full py-2.5 rounded-xl border border-slate-300 hover:border-brand-red hover:text-brand-red text-slate-600 font-bold text-xs uppercase tracking-wider transition"
                  >
                    Reset Semua Filter
                  </button>
                </aside>

                {/* PRODUCT GRID */}
                <div className="lg:col-span-9">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6 bg-white p-4 rounded-2xl border border-slate-200">
                    <div className="text-sm font-semibold text-slate-700">
                      Menampilkan <span className="font-extrabold text-brand-blue">{filteredProducts.length}</span> dari{' '}
                      {TIRE_PRODUCTS.length} seri ban forklift
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateTo('trade-in', 'buy-used')}
                      className="text-xs font-extrabold text-brand-red hover:underline"
                    >
                      Punya Ban Bekas? Kami Beli di Sini &rarr;
                    </button>
                  </div>

                  {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                      {filteredProducts.map((prod) => renderProductCard(prod))}
                    </div>
                  ) : (
                    <div className="bg-white rounded-3xl p-12 border border-slate-200 text-center">
                      <h3 className="font-display font-bold text-2xl text-brand-blue">Ban Tidak Ditemukan</h3>
                      <p className="text-sm text-slate-600 mt-2 mb-6">
                        Tidak ada seri ban yang cocok dengan kombinasi filter pencarian Anda saat ini.
                      </p>
                      <button
                        type="button"
                        onClick={resetAllFilters}
                        className="px-6 py-3 rounded-xl bg-brand-red text-white font-bold text-sm"
                      >
                        Tampilkan Semua 24 Seri Ban
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </section>
          </>
        )}

        {/* ================================================================= */}
        {/* 3. HALAMAN DETAIL PRODUK BAN                                      */}
        {/* ================================================================= */}
        {activePage === 'product-detail' && (
          <>
            <div className="bg-white border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                <div className="flex items-center gap-2 text-slate-500">
                  <button type="button" onClick={() => navigateTo('home')} className="hover:text-brand-royal">
                    Beranda
                  </button>
                  <span>/</span>
                  <button type="button" onClick={() => navigateTo('products')} className="hover:text-brand-royal">
                    Ban (Produk)
                  </button>
                  <span>/</span>
                  <span className="text-brand-blue">{selectedProduct.name}</span>
                </div>
                <button
                  type="button"
                  onClick={() => navigateTo('products')}
                  className="text-brand-red hover:underline flex items-center gap-1"
                >
                  <span>&larr; Kembali ke Katalog Ban</span>
                </button>
              </div>
            </div>

            <section className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                {/* LEFT COLUMN: Galeri Gambar */}
                <div className="lg:col-span-6 space-y-4">
                  <div className="relative rounded-3xl overflow-hidden bg-slate-900 border-2 border-slate-200 shadow-xl h-80 sm:h-[430px]">
                    <img
                      src={selectedProduct.images[selectedGalleryIdx]?.url || FALLBACK_IMG}
                      alt={selectedProduct.name}
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_IMG;
                      }}
                      className="w-full h-full object-cover transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="px-3 py-1 rounded-lg bg-brand-red text-white text-xs font-extrabold uppercase tracking-wider shadow">
                        {selectedProduct.badge}
                      </span>
                      <span className="px-3 py-1 rounded-lg bg-brand-blue/90 text-white font-mono text-xs font-bold">
                        {selectedProduct.code}
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-white">
                      <div>
                        <span className="text-[10px] uppercase tracking-widest text-blue-200 block font-bold">
                          Tampilan Galeri {selectedGalleryIdx + 1}/{selectedProduct.images.length}
                        </span>
                        <span className="font-bold text-sm">{selectedProduct.images[selectedGalleryIdx]?.label}</span>
                      </div>
                    </div>
                  </div>

                  {/* Thumbnail Strip */}
                  <div className="grid grid-cols-3 gap-3">
                    {selectedProduct.images.map((imgObj, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedGalleryIdx(idx)}
                        className={`relative rounded-2xl overflow-hidden h-24 sm:h-28 border-2 transition text-left ${
                          idx === selectedGalleryIdx
                            ? 'border-brand-red ring-2 ring-brand-red/30 shadow-md'
                            : 'border-slate-200 opacity-75 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={imgObj.url}
                          alt={imgObj.label}
                          onError={(e) => {
                            e.currentTarget.src = FALLBACK_IMG;
                          }}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                        <span className="absolute bottom-2 left-2.5 right-2 text-[10px] font-bold text-white line-clamp-1">
                          {imgObj.label}
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* Struktur Konstruksi Tapak */}
                  <div className="bg-white rounded-3xl p-5 border border-slate-200 flex items-center gap-5 shadow-xs">
                    <div className="shrink-0 w-24 h-24 rounded-2xl overflow-hidden border border-slate-200 bg-slate-900">
                      <img
                        src={selectedProduct.treadImage || selectedProduct.images[0]?.url || FALLBACK_IMG}
                        alt={`Tapak ${selectedProduct.name}`}
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_IMG;
                        }}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-brand-royal">
                        Struktur Konstruksi Tapak
                      </span>
                      <h4 className="font-display font-bold text-base text-brand-blue mt-0.5">{selectedProduct.compound}</h4>
                      <p className="text-xs text-slate-600 mt-1">
                        Kedalaman Alur: <strong>{selectedProduct.treadDepth}</strong> &bull; Kapasitas Beban:{' '}
                        <strong>{selectedProduct.loadCapacity}</strong>
                      </p>
                    </div>
                  </div>
                </div>

                {/* RIGHT COLUMN: Deskripsi & Transaksi (Pesan Masuk Keranjang + WhatsApp Kerja Sama Terpisah) */}
                <div className="lg:col-span-6 bg-white rounded-3xl p-7 sm:p-9 border border-slate-200 shadow-lg space-y-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="px-3 py-1 rounded-lg bg-blue-50 text-brand-royal border border-blue-200 text-xs font-extrabold uppercase">
                        Tipe {selectedProduct.category}
                      </span>
                      {selectedProduct.fuelCompatibility.map((fuel) => (
                        <span key={fuel} className="px-3 py-1 rounded-lg bg-slate-100 text-brand-blue text-xs font-bold">
                          Cocok: Forklift {fuel}
                        </span>
                      ))}
                    </div>

                    <h1 className="font-display font-bold text-3xl sm:text-4xl text-brand-blue">{selectedProduct.name}</h1>
                    <p className="text-brand-red font-bold text-sm sm:text-base mt-1">{selectedProduct.tagline}</p>
                  </div>

                  {/* Harga Satuan & Estimasi Total Dinamis */}
                  <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="block text-[11px] font-extrabold uppercase tracking-wider text-brand-royal">
                        Harga Satuan (Ukuran {detailSize})
                      </span>
                      <div className="font-display font-bold text-2xl sm:text-3xl text-brand-red mt-0.5">
                        {formatRupiah(activeDetailPrice)}{' '}
                        <span className="text-xs font-sans font-semibold text-slate-500">/ unit</span>
                      </div>
                    </div>
                    <div className="text-left sm:text-right">
                      <span className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                        Estimasi Total ({Math.max(1, detailQty)} Unit)
                      </span>
                      <div className="font-display font-bold text-xl text-brand-blue mt-0.5">
                        {formatRupiah(activeDetailTotal)}
                      </div>
                    </div>
                  </div>

                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{selectedProduct.description}</p>

                  {/* Key Features */}
                  <div className="space-y-2.5 pt-2 border-t border-slate-100">
                    <h3 className="font-display font-bold text-base text-brand-blue uppercase tracking-wide">
                      Keunggulan Teknis Utama
                    </h3>
                    <ul className="space-y-2">
                      {selectedProduct.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <span className="w-5 h-5 rounded-full bg-blue-100 text-brand-royal flex items-center justify-center shrink-0 mt-0.5 text-xs font-extrabold">
                            &#10003;
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Order Box */}
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-brand-blue">
                        Konfigurasi Pemesanan
                      </span>
                      <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200">
                        Gratis Ongkir Jabodetabek
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-extrabold uppercase text-slate-600 mb-1">Pilih Ukuran Ban</label>
                        <select
                          value={detailSize}
                          onChange={(e) => setDetailSize(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white font-mono font-bold text-sm text-brand-blue outline-none"
                        >
                          {selectedProduct.sizes.map((sz) => (
                            <option key={sz} value={sz}>
                              {sz} — {formatRupiah(getProductPrice(selectedProduct, sz))}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-extrabold uppercase text-slate-600 mb-1">
                          Jumlah Kebutuhan (Unit)
                        </label>
                        <input
                          type="number"
                          min="1"
                          max="500"
                          value={detailQty}
                          onChange={(e) => setDetailQty(Math.max(1, parseInt(e.target.value || '1', 10)))}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white font-bold text-sm text-brand-blue outline-none"
                        />
                      </div>
                    </div>

                    {/* Tombol Pesan (Masuk Keranjang) & Tombol Pesan via WhatsApp */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => addToCart(selectedProduct.id, detailSize, Math.max(1, detailQty))}
                        className="w-full py-3.5 px-5 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-bold text-sm shadow-lg transition flex items-center justify-center gap-2"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.3" viewBox="0 0 24 24">
                          <circle cx="9" cy="21" r="1" />
                          <circle cx="20" cy="21" r="1" />
                          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                        </svg>
                        <span>Pesan</span>
                      </button>

                      <a
                        href={productWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg transition flex items-center justify-center gap-2"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z" />
                        </svg>
                        <span>Pesan via WhatsApp</span>
                      </a>
                    </div>

                    {/* Keterangan Kerja Sama Terpisah di Bawah Tombol */}
                    <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-xs text-slate-700 leading-relaxed">
                      <span className="font-extrabold text-brand-blue uppercase tracking-wider block mb-0.5">
                        Keterangan: Kerja Sama Pengadaan &amp; Kontrak Armada
                      </span>
                      Tombol <strong>Pesan via WhatsApp</strong> ditujukan khusus untuk pengajuan{' '}
                      <strong>Kerja Sama B2B</strong>, kontrak suplai berkala perusahaan, maupun konsultasi teknis spesifikasi
                      armada langsung bersama tim FORKTIRE PRO.
                    </div>
                  </div>
                </div>
              </div>

              {/* Technical Specifications Table */}
              <div className="mt-12 bg-white rounded-3xl p-7 sm:p-9 border border-slate-200 shadow-xs">
                <div className="flex items-center gap-2.5 mb-6">
                  <span className="w-3 h-3 rounded-full bg-brand-red" />
                  <h2 className="font-display font-bold text-2xl text-brand-blue">
                    Spesifikasi Teknis Lengkap &bull; {selectedProduct.name}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="p-4 rounded-2xl bg-slate-50 flex justify-between gap-4">
                    <span className="font-bold text-slate-500">Kapasitas Beban Maksimal</span>
                    <span className="font-extrabold text-brand-blue text-right">{selectedProduct.loadCapacity}</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 flex justify-between gap-4">
                    <span className="font-bold text-slate-500">Kedalaman Alur Tapak</span>
                    <span className="font-extrabold text-brand-blue text-right">{selectedProduct.treadDepth}</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 flex justify-between gap-4">
                    <span className="font-bold text-slate-500">Garansi Operasional</span>
                    <span className="font-extrabold text-brand-red text-right">{selectedProduct.warranty}</span>
                  </div>
                  {Object.entries(selectedProduct.specs).map(([k, v]) => (
                    <div key={k} className="p-4 rounded-2xl bg-slate-50 flex justify-between gap-4">
                      <span className="font-bold text-slate-500">{k}</span>
                      <span className="font-extrabold text-brand-blue text-right">{v}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Related Products */}
              <div className="mt-14">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-display font-bold text-2xl text-brand-blue">Seri Ban Forklift Lainnya</h3>
                  <button
                    type="button"
                    onClick={() => navigateTo('products')}
                    className="text-sm font-bold text-brand-royal hover:text-brand-red"
                  >
                    Lihat Semua 24 Seri &rarr;
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {TIRE_PRODUCTS.filter((p) => p.id !== selectedProduct.id)
                    .slice(0, 3)
                    .map((rel) => renderProductCard(rel))}
                </div>
              </div>
            </section>
          </>
        )}

        {/* ================================================================= */}
        {/* 4. HALAMAN LAYANAN TUKAR TAMBAH & JUAL BAN BEKAS KAMI BELI        */}
        {/* ================================================================= */}
        {activePage === 'trade-in' && (
          <>
            <section className="bg-brand-blue text-white py-12 border-b-4 border-brand-red">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <span className="inline-block px-3 py-1 rounded-full bg-brand-red text-xs font-extrabold uppercase tracking-wider mb-3">
                  Trade-In &amp; Used Tire Buyback Program
                </span>
                <h1 className="font-display font-bold text-3xl sm:text-5xl">
                  Pusat Layanan Tukar Tambah &amp; Jual Ban Bekas Kami Beli
                </h1>
                <p className="text-blue-100 max-w-2xl mt-2 text-sm sm:text-base">
                  Pilih program tukar tambah berdasarkan 3 jenis bahan bakar forklift (Elektrik, LPG, Diesel) atau tawarkan stok
                  ban bekas perusahaan Anda untuk kami beli dan jemput langsung.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setTradeInTab('fuel')}
                    className={`px-6 py-3.5 rounded-2xl font-bold text-sm transition flex items-center gap-2 ${
                      tradeInTab === 'fuel' ? 'bg-white text-brand-blue shadow-xl' : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-royal" />
                    <span>1. Tukar Tambah 3 Jenis Bahan Bakar (Elektrik • LPG • Diesel)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTradeInTab('buy-used')}
                    className={`px-6 py-3.5 rounded-2xl font-bold text-sm transition flex items-center gap-2 ${
                      tradeInTab === 'buy-used'
                        ? 'bg-brand-red text-white shadow-xl'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-white" />
                    <span>2. Jual Ban Bekas Kami Beli</span>
                  </button>
                </div>
              </div>
            </section>

            <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {tradeInTab === 'fuel' ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-5 space-y-5">
                    <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs">
                      <h2 className="font-display font-bold text-2xl text-brand-blue mb-2">
                        Tukar Tambah Berdasarkan 3 Jenis Bahan Bakar
                      </h2>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Setiap sistem penggerak forklift membutuhkan karakteristik kompon ban yang berbeda. Ajukan tukar tambah
                        paket ban baru sesuai bahan bakar armada Anda:
                      </p>

                      <div className="mt-5 space-y-3">
                        <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200">
                          <div className="font-bold text-brand-royal text-sm">1. Forklift Elektrik (Battery)</div>
                          <p className="text-xs text-slate-600 mt-1">
                            Ban kompon Low-Rolling-Resistance untuk hemat baterai dan menjaga efisiensi operasional gudang.
                          </p>
                        </div>
                        <div className="p-4 rounded-2xl bg-red-50 border border-red-200">
                          <div className="font-bold text-brand-red text-sm">2. Forklift LPG / Gas</div>
                          <p className="text-xs text-slate-600 mt-1">
                            Ban Heat-Dissipating tahan suhu tinggi untuk operasi multi-shift tanpa jeda.
                          </p>
                        </div>
                        <div className="p-4 rounded-2xl bg-slate-100 border border-slate-300">
                          <div className="font-bold text-brand-blue text-sm">3. Forklift Diesel / Solar</div>
                          <p className="text-xs text-slate-600 mt-1">
                            Ban Heavy-Duty Lug dengan daya cengkeram ekstrem di medan berat dan pelabuhan.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-7 bg-white rounded-3xl p-8 border border-slate-200 shadow-lg">
                    <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-100">
                      <h3 className="font-display font-bold text-2xl text-brand-blue">Formulir Tukar Tambah Armada</h3>
                      <span className="px-3 py-1 rounded-lg bg-red-50 text-brand-red text-xs font-bold">
                        Tercatat di Dashboard
                      </span>
                    </div>

                    <form onSubmit={handleSubmitFuelTradeIn} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {[
                          { val: 'Elektrik', title: 'ELEKTRIK', sub: 'Battery Power' },
                          { val: 'LPG', title: 'LPG / GAS', sub: 'Clean Combustion' },
                          { val: 'Diesel', title: 'DIESEL', sub: 'Heavy Torque' }
                        ].map((item) => (
                          <label key={item.val} className="cursor-pointer">
                            <input
                              type="radio"
                              name="fuelChoice"
                              value={item.val}
                              checked={fuelChoice === item.val}
                              onChange={(e) => setFuelChoice(e.target.value)}
                              className="peer sr-only"
                            />
                            <div className="p-4 rounded-2xl border-2 border-slate-200 peer-checked:border-brand-royal peer-checked:bg-blue-50 text-center transition">
                              <div className="font-display font-bold text-base text-brand-blue">{item.title}</div>
                              <div className="text-[11px] text-slate-500">{item.sub}</div>
                            </div>
                          </label>
                        ))}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-extrabold text-slate-700 uppercase mb-1.5">
                            Kapasitas Angkat Forklift
                          </label>
                          <select
                            value={fuelCapacity}
                            onChange={(e) => setFuelCapacity(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-slate-300 font-semibold text-sm outline-none"
                          >
                            <option value="1.5 - 2.5 Ton">1.5 - 2.5 Ton</option>
                            <option value="3.0 - 3.5 Ton">3.0 - 3.5 Ton</option>
                            <option value="5.0 - 7.0 Ton">5.0 - 7.0 Ton</option>
                            <option value="> 8.0 Ton Heavy">&gt; 8.0 Ton Heavy Duty</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-extrabold text-slate-700 uppercase mb-1.5">
                            Jumlah Unit Forklift
                          </label>
                          <input
                            type="number"
                            min="1"
                            value={fuelUnitCount}
                            onChange={(e) => setFuelUnitCount(e.target.value)}
                            required
                            className="w-full px-4 py-3 rounded-xl border border-slate-300 font-semibold text-sm outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-extrabold text-slate-700 uppercase mb-1.5">
                          Pilih Seri Ban Pengganti (24 Seri)
                        </label>
                        <select
                          value={fuelTargetTire}
                          onChange={(e) => setFuelTargetTire(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-slate-300 font-semibold text-sm outline-none"
                        >
                          {TIRE_PRODUCTS.map((p) => (
                            <option key={p.id} value={p.name}>
                              {p.name} ({p.code} • Tipe {p.category})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-extrabold text-slate-700 uppercase mb-1.5">
                          Catatan Kondisi Unit / Ukuran Ban Lama
                        </label>
                        <textarea
                          rows="3"
                          value={fuelNotes}
                          onChange={(e) => setFuelNotes(e.target.value)}
                          placeholder="Contoh: 2 unit forklift elektrik ukuran depan 7.00-12 belakang 6.00-9..."
                          className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm outline-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-4 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-bold text-sm uppercase tracking-wider shadow-lg transition flex items-center justify-center gap-2"
                      >
                        <span>Kirim Pengajuan Tukar Tambah</span>
                      </button>
                    </form>
                  </div>
                </div>
              ) : (
                /* TAB 2: JUAL BAN BEKAS KAMI BELI + UPLOAD FOTO KONDISI BAN */
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-5 space-y-5">
                    <div className="bg-gradient-to-br from-brand-blue to-blue-950 text-white rounded-3xl p-7 shadow-xl">
                      <span className="px-3 py-1 rounded-lg bg-brand-red text-xs font-extrabold uppercase">
                        Used Tire Buyback Program
                      </span>
                      <h2 className="font-display font-bold text-2xl mt-3">Jual Ban Bekas Kami Beli</h2>
                      <p className="text-sm text-blue-100 mt-2 leading-relaxed">
                        Jangan biarkan ban forklift bekas menumpuk di area gudang Anda. <strong>FORKTIRE PRO membeli kembali</strong>{' '}
                        ban forklift bekas berbagai ukuran dan merek dengan layanan penjemputan langsung ke lokasi industri Anda.
                      </p>

                      <div className="mt-6 space-y-3 text-xs">
                        <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/10">
                          <span>Ukuran Kecil (18x7-8 / 6.00-9)</span>
                          <span className="font-bold text-red-300">Penilaian Tier A</span>
                        </div>
                        <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/10">
                          <span>Ukuran Menengah (7.00-12 / 28x9-15)</span>
                          <span className="font-bold text-red-300">Penilaian Tier B</span>
                        </div>
                        <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/10">
                          <span>Ukuran Besar (8.25-15 / 10.00-20)</span>
                          <span className="font-bold text-red-300">Penilaian Tier C</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-7 bg-white rounded-3xl p-8 border border-slate-200 shadow-lg">
                    <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-100">
                      <h3 className="font-display font-bold text-2xl text-brand-blue">Formulir Penawaran Jual Ban Bekas</h3>
                      <span className="px-3 py-1 rounded-lg bg-blue-50 text-brand-royal text-xs font-bold">
                        Cek Kondisi oleh Admin
                      </span>
                    </div>

                    <form onSubmit={handleSubmitBuyUsedTires} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-extrabold text-slate-700 uppercase mb-1.5">
                            Kategori Ukuran Ban Bekas
                          </label>
                          <select
                            value={usedTireCategory}
                            onChange={(e) => setUsedTireCategory(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-slate-300 font-semibold text-sm outline-none"
                          >
                            <option value="Kecil (18x7-8 / 6.00-9)">Kecil (18x7-8 / 6.00-9)</option>
                            <option value="Menengah (7.00-12 / 28x9-15)">Menengah (7.00-12 / 28x9-15)</option>
                            <option value="Besar (8.25-15 / 10.00-20)">Besar (8.25-15 / 10.00-20)</option>
                            <option value="Campuran Berbagai Ukuran">Campuran Berbagai Ukuran</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-extrabold text-slate-700 uppercase mb-1.5">
                            Jumlah Ban Bekas Dijual (Unit)
                          </label>
                          <input
                            type="number"
                            min="1"
                            max="500"
                            value={usedTireQty}
                            onChange={(e) => setUsedTireQty(e.target.value)}
                            required
                            className="w-full px-4 py-3 rounded-xl border border-slate-300 font-semibold text-sm outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-extrabold text-slate-700 uppercase mb-1.5">
                          Estimasi Kondisi Ban Bekas
                        </label>
                        <select
                          value={usedTireCondition}
                          onChange={(e) => setUsedTireCondition(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-slate-300 font-semibold text-sm outline-none"
                        >
                          <option value="Kondisi Casing Utuh (Layak Vulkanisir / Daur Ulang)">
                            Kondisi Casing Utuh (Layak Vulkanisir / Daur Ulang)
                          </option>
                          <option value="Tapak Tipis / Aus Merata (Casing Baik)">Tapak Tipis / Aus Merata (Casing Baik)</option>
                          <option value="Campuran Kondisi Gudang (Perlu Survei Lokasi)">
                            Campuran Kondisi Gudang (Perlu Survei Lokasi)
                          </option>
                        </select>
                      </div>

                      {/* UPLOAD FOTO KONDISI BAN UNTUK DICEK ADMIN */}
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="block text-xs font-extrabold text-slate-700 uppercase">
                            Upload Foto Kondisi Ban (Maks. 4 Foto)
                          </label>
                          <span className="text-[11px] font-bold text-slate-500">{usedTirePhotos.length}/4 Foto</span>
                        </div>

                        <label className="flex flex-col items-center justify-center w-full p-5 rounded-2xl border-2 border-dashed border-slate-300 hover:border-brand-royal bg-slate-50 hover:bg-blue-50/40 cursor-pointer transition text-center">
                          <svg
                            className="w-8 h-8 text-brand-royal mb-2"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 16V4m0 0-4 4m4-4 4 4" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M20 16v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2" />
                          </svg>
                          <span className="text-xs font-bold text-brand-blue">
                            Klik untuk memilih foto kondisi tapak &amp; dinding ban
                          </span>
                          <span className="text-[11px] text-slate-500 mt-0.5">
                            Format JPG, PNG, WEBP (Maks. 5 MB per foto) untuk dicek oleh Admin
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={handleUsedTirePhotoUpload}
                            className="hidden"
                          />
                        </label>

                        {usedTirePhotoError && (
                          <p className="text-xs font-bold text-brand-red mt-1.5">{usedTirePhotoError}</p>
                        )}

                        {usedTirePhotos.length > 0 && (
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3">
                            {usedTirePhotos.map((photo) => (
                              <div
                                key={photo.id}
                                className="relative rounded-xl overflow-hidden border border-slate-200 bg-slate-900 h-24 group"
                              >
                                <img src={photo.dataUrl} alt={photo.name} className="w-full h-full object-cover" />
                                <button
                                  type="button"
                                  onClick={() => removeUsedTirePhoto(photo.id)}
                                  title="Hapus foto"
                                  className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-brand-red text-white text-xs font-extrabold flex items-center justify-center shadow"
                                >
                                  &times;
                                </button>
                                <span className="absolute bottom-1 left-1.5 right-1.5 text-[9px] text-white bg-black/60 px-1.5 py-0.5 rounded truncate">
                                  {photo.name}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-extrabold text-slate-700 uppercase mb-1.5">
                          Lokasi Penjemputan &amp; Catatan Tambahan
                        </label>
                        <textarea
                          rows="3"
                          value={usedTireNotes}
                          onChange={(e) => setUsedTireNotes(e.target.value)}
                          placeholder="Contoh: 12 ban bekas ukuran 7.00-12 & 6.00-9 siap angkut di Kawasan Industri Cikarang..."
                          className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm outline-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-4 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-bold text-sm uppercase tracking-wider shadow-lg transition"
                      >
                        Ajukan Penjualan Ban Bekas Sekarang
                      </button>
                    </form>
                  </div>
                </div>
              )}
            </section>
          </>
        )}

        {/* ================================================================= */}
        {/* 5. HALAMAN TENTANG KAMI                                           */}
        {/* ================================================================= */}
        {activePage === 'about' && (
          <>
            <section className="relative bg-brand-blue text-white py-16 sm:py-24 overflow-hidden border-b-4 border-brand-red">
              <img
                src="/asset-bg/background1.jpe"
                alt="Fasilitas Rekayasa FORKTIRE PRO"
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_IMG;
                }}
                className="absolute inset-0 w-full h-full object-cover opacity-25"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0B2545] via-[#0B2545]/90 to-[#0B2545]/60" />

              <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <span className="inline-block px-3.5 py-1 rounded-full bg-brand-red text-xs font-extrabold uppercase tracking-widest mb-4">
                  Tentang Kami &bull; Corporate Profile
                </span>
                <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-6xl max-w-3xl leading-tight">
                  Mendorong Efisiensi Mobilitas Industri Melalui Teknologi Ban Presisi
                </h1>
                <p className="text-blue-100 max-w-2xl mt-4 text-base sm:text-lg leading-relaxed">
                  FORKTIRE PRO adalah mitra strategis penyedia 24 seri ban forklift berkinerja tinggi dan pelopor program
                  ekonomi sirkular daur ulang karet industri di Indonesia.
                </p>
              </div>
            </section>

            <section className="bg-white border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
                  <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200">
                    <div className="font-display font-bold text-3xl sm:text-4xl text-brand-red">15+ Tahun</div>
                    <div className="text-xs font-bold uppercase tracking-wider text-brand-blue mt-1">Pengalaman Ban Industri</div>
                  </div>
                  <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200">
                    <div className="font-display font-bold text-3xl sm:text-4xl text-brand-royal">24 Seri</div>
                    <div className="text-xs font-bold uppercase tracking-wider text-brand-blue mt-1">Elektrik • LPG • Diesel</div>
                  </div>
                  <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200">
                    <div className="font-display font-bold text-3xl sm:text-4xl text-brand-blue">12.500+</div>
                    <div className="text-xs font-bold uppercase tracking-wider text-brand-blue mt-1">Ban Bekas Didaur Ulang</div>
                  </div>
                  <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200">
                    <div className="font-display font-bold text-3xl sm:text-4xl text-emerald-600">ISO 9001</div>
                    <div className="text-xs font-bold uppercase tracking-wider text-brand-blue mt-1">Standar ETRTO &amp; TRA</div>
                  </div>
                </div>
              </div>
            </section>

            <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-6 space-y-5">
                  <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-red">Komitmen Keunggulan</span>
                  <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-blue leading-tight">
                    Standar Rekayasa Global untuk Produktivitas Tanpa Henti
                  </h2>
                  <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                    Di lingkungan logistik modern, pelabuhan, maupun pabrik manufaktur 24 jam, keandalan ban forklift menentukan
                    kelancaran seluruh rantai pasok. FORKTIRE PRO menghadirkan 24 lini seri ban Solid Resilient, Pneumatic,
                    Non-Marking, dan Press-On Band yang diformulasikan untuk forklift <strong>Elektrik, LPG, dan Diesel</strong>.
                  </p>
                  <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                    Dengan dukungan pemesanan langsung di website, <strong>Gratis Ongkir Jabodetabek</strong> (pembayaran COD &amp;
                    Transfer Bank BCA/Mandiri), serta layanan <strong>Jual Ban Bekas Kami Beli</strong>, kami memastikan pengelolaan
                    ban armada perusahaan berjalan praktis dan transparan.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => navigateTo('products')}
                      className="px-6 py-3.5 rounded-xl bg-brand-blue hover:bg-brand-royal text-white font-bold text-sm transition"
                    >
                      Lihat 24 Seri Ban Kami
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTo('trade-in')}
                      className="px-6 py-3.5 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-bold text-sm transition"
                    >
                      Layanan Tukar Tambah &amp; Beli Bekas
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                    <img
                      src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=80"
                      alt="Operasional Gudang Logistik FORKTIRE PRO"
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_IMG;
                      }}
                      className="w-full h-80 sm:h-96 object-cover"
                    />
                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-brand-blue/95 to-transparent p-6 text-white">
                      <div className="text-xs font-bold uppercase text-red-300">Pusat Distribusi &amp; Solusi Armada</div>
                      <div className="font-display font-bold text-lg">
                        Dukungan Penuh untuk Gudang Modern &amp; Industri Berat
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div className="text-center max-w-2xl mx-auto mb-10">
                  <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-royal">Pilar Utama Kami</span>
                  <h2 className="font-display font-bold text-3xl text-brand-blue mt-1">
                    Inovasi Produk &amp; Keberlanjutan Lingkungan
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm">
                    <div className="h-52 overflow-hidden">
                      <img
                        src="https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1000&q=80"
                        alt="Riset Kompon Ban"
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_IMG;
                        }}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <span className="text-xs font-extrabold text-brand-royal uppercase">01. Presisi Material</span>
                      <h3 className="font-display font-bold text-xl text-brand-blue mt-1">Kompon Khusus 3 Bahan Bakar</h3>
                      <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                        Setiap kompon karet diuji ketahanan panas, hambatan gulir, dan daya cengkeramnya agar selaras dengan
                        karakteristik mesin Elektrik, LPG, maupun Diesel.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm">
                    <div className="h-52 overflow-hidden">
                      <img
                        src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1000&q=80"
                        alt="Program Beli Ban Bekas"
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_IMG;
                        }}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <span className="text-xs font-extrabold text-brand-red uppercase">02. Ekonomi Sirkular</span>
                      <h3 className="font-display font-bold text-xl text-brand-blue mt-1">Jual Ban Bekas Kami Beli</h3>
                      <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                        Kami membeli kembali dan mengolah ban forklift bekas perusahaan menjadi elastomer mikronisasi ramah
                        lingkungan.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm">
                    <div className="h-52 overflow-hidden">
                      <img
                        src="/asset-bg/img2.jpeg"
                        alt="Layanan Cepat Armada"
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_IMG;
                        }}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <span className="text-xs font-extrabold text-brand-blue uppercase">03. Pengiriman Cepat</span>
                      <h3 className="font-display font-bold text-xl text-brand-blue mt-1">Gratis Ongkir Jabodetabek</h3>
                      <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                        Didukung armada distribusi cepat untuk wilayah Jakarta, Bogor, Depok, Tangerang, dan Bekasi dengan opsi
                        pembayaran COD maupun Transfer Bank.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {/* ================================================================= */}
        {/* 6. HALAMAN DASHBOARD PELANGGAN (TRANSAKSI, KERANJANG, AKUN)       */}
        {/* ================================================================= */}
        {activePage === 'dashboard' && (
          <>
            {!user ? (
              <div className="max-w-xl mx-auto my-16 bg-white rounded-3xl p-8 border border-slate-200 text-center shadow-lg">
                <h2 className="font-display font-bold text-2xl text-brand-blue">Portal Pelanggan &amp; Mitra</h2>
                <p className="text-sm text-slate-600 mt-2 mb-6">
                  Silakan masuk atau daftar terlebih dahulu untuk mengakses Keranjang, Kode Pesanan, Pengaturan Alamat, dan
                  Riwayat Transaksi Anda.
                </p>
                <button
                  type="button"
                  onClick={() => openAuthModal('login')}
                  className="px-6 py-3 rounded-xl bg-brand-red text-white font-bold text-sm"
                >
                  Masuk / Daftar Sekarang
                </button>
              </div>
            ) : (
              <>
                <section className="bg-brand-blue text-white py-10 border-b-4 border-brand-red">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-widest text-red-300">
                        Dashboard Transaksi &amp; Akun Terverifikasi
                      </span>
                      <h1 className="font-display font-bold text-3xl mt-1">{user.name}</h1>
                      <p className="text-sm text-blue-200">
                        {user.company || 'Mitra Perusahaan'} &bull; {user.email}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
                      {isSupabaseConfigured() && (
                        <button
                          type="button"
                          onClick={() => syncTransactionsFromSupabase(user.email)}
                          className="px-4 py-2.5 rounded-xl bg-blue-900 hover:bg-brand-royal text-white font-bold text-xs transition"
                        >
                          {isSyncingSupabase ? 'Menyinkronkan...' : 'Segarkan Status Admin'}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-brand-red text-white font-bold text-xs uppercase tracking-wider transition"
                      >
                        Keluar Akun
                      </button>
                    </div>
                  </div>

                  {/* Dashboard Sub-Tabs */}
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setDashboardTab('orders')}
                      className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition ${
                        dashboardTab === 'orders' ? 'bg-white text-brand-blue shadow' : 'bg-white/10 text-white hover:bg-white/20'
                      }`}
                    >
                      Riwayat Transaksi &amp; Kode Pesanan ({transactions.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setDashboardTab('cart')}
                      className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition flex items-center gap-2 ${
                        dashboardTab === 'cart' ? 'bg-brand-red text-white shadow' : 'bg-white/10 text-white hover:bg-white/20'
                      }`}
                    >
                      <span>Keranjang &amp; Checkout</span>
                      {totalCartQty > 0 && (
                        <span className="px-2 py-0.5 rounded-full bg-white text-brand-red text-[11px] font-extrabold">
                          {totalCartQty}
                        </span>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDashboardTab('account')}
                      className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition ${
                        dashboardTab === 'account' ? 'bg-white text-brand-blue shadow' : 'bg-white/10 text-white hover:bg-white/20'
                      }`}
                    >
                      Pengaturan Akun &amp; Alamat
                    </button>
                  </div>
                </section>

                <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  {/* TAB 1: RIWAYAT TRANSAKSI TRANSPARAN + STATUS ADMIN */}
                  {dashboardTab === 'orders' && (
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                        <div>
                          <h2 className="font-display font-bold text-2xl text-brand-blue">
                            Transparansi Semua Transaksi &amp; Kode Pesanan
                          </h2>
                          <p className="text-xs text-slate-500 mt-0.5">
                            Seluruh pemesanan ban, metode pembayaran, kode pesanan, dan status verifikasi admin tercatat secara
                            transparan.
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => navigateTo('products')}
                            className="px-4 py-2 rounded-xl bg-brand-royal text-white text-xs font-bold"
                          >
                            + Pesan Ban
                          </button>
                          <button
                            type="button"
                            onClick={() => navigateTo('trade-in')}
                            className="px-4 py-2 rounded-xl bg-brand-red text-white text-xs font-bold"
                          >
                            + Tukar Tambah / Jual Bekas
                          </button>
                        </div>
                      </div>

                      <div className="space-y-4">
                        {transactions.map((trx) => (
                          <div
                            key={trx.id}
                            className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4"
                          >
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                              <div className="flex flex-wrap items-center gap-2.5">
                                <span className="px-3 py-1 rounded-lg bg-brand-blue text-white font-mono text-xs font-extrabold">
                                  Kode Pesanan: {trx.orderCode}
                                </span>
                                <span className="font-mono text-xs font-bold text-slate-400">({trx.id})</span>
                                <span className="px-2.5 py-0.5 rounded-md bg-blue-50 text-brand-royal text-[11px] font-bold">
                                  {trx.type}
                                </span>
                                <span className="text-xs text-slate-400">{trx.date}</span>
                              </div>

                              <span
                                className={`px-3.5 py-1.5 rounded-xl border text-xs font-extrabold self-start md:self-auto ${getStatusBadgeStyle(
                                  trx.status
                                )}`}
                              >
                                Status: {trx.status}
                              </span>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 text-sm">
                              <div className="lg:col-span-7 space-y-2">
                                <div className="font-bold text-brand-blue text-base">{trx.summary}</div>
                                {trx.totalAmount > 0 && (
                                  <div className="text-sm font-extrabold text-brand-red">
                                    Total Transaksi: {formatRupiah(trx.totalAmount)} ({trx.totalQty} Unit)
                                  </div>
                                )}
                                <div className="text-xs text-slate-600">
                                  <span className="font-bold text-slate-700">Metode Pembayaran:</span>{' '}
                                  <span className="font-extrabold text-emerald-700">{trx.paymentMethod}</span>
                                  {trx.transferSender ? ` (a.n. ${trx.transferSender})` : ''}
                                </div>
                                {trx.notes && (
                                  <div className="text-xs text-slate-500">
                                    <span className="font-bold text-slate-600">Catatan Anda:</span> {trx.notes}
                                  </div>
                                )}
                                {trx.adminNote && (
                                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                                    <span className="font-extrabold uppercase block mb-0.5">Info / Catatan Admin:</span>
                                    {trx.adminNote}
                                  </div>
                                )}

                                {/* Lampiran Foto Kondisi Ban Bekas */}
                                {trx.tirePhotos && trx.tirePhotos.length > 0 && (
                                  <div className="pt-2">
                                    <span className="block text-[11px] font-extrabold uppercase text-slate-500 mb-1.5">
                                      Foto Kondisi Ban Terlampir ({trx.tirePhotos.length} Foto):
                                    </span>
                                    <div className="flex flex-wrap gap-2">
                                      {trx.tirePhotos.map((ph, idx) => (
                                        <img
                                          key={ph.id || idx}
                                          src={ph.dataUrl}
                                          alt={ph.name || 'Kondisi Ban'}
                                          className="w-16 h-16 rounded-xl object-cover border border-slate-200"
                                        />
                                      ))}
                                    </div>
                                  </div>
                                )}
                              </div>

                              <div className="lg:col-span-5 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
                                <span className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                                  Data Penerima &amp; Alamat Pengiriman
                                </span>
                                <div className="font-bold text-brand-blue">
                                  {trx.pic} {trx.company ? `(${trx.company})` : ''}
                                </div>
                                <div className="text-slate-600 font-semibold">Telp: {trx.phone || '-'}</div>
                                <div className="text-slate-600 leading-relaxed">{trx.shippingAddress || '-'}</div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* TAB 2: KERANJANG & CHECKOUT (COD / BCA / MANDIRI) */}
                  {dashboardTab === 'cart' && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                      <div className="lg:col-span-7 space-y-4">
                        <div className="flex items-center justify-between">
                          <h2 className="font-display font-bold text-2xl text-brand-blue">
                            Keranjang Pesanan Ban ({totalCartQty} Unit)
                          </h2>
                          <button
                            type="button"
                            onClick={() => navigateTo('products')}
                            className="text-xs font-extrabold text-brand-royal hover:underline"
                          >
                            + Tambah Produk Lain
                          </button>
                        </div>

                        {cart.length === 0 ? (
                          <div className="bg-white rounded-3xl p-10 border border-slate-200 text-center space-y-4">
                            <p className="text-slate-600 text-sm font-medium">
                              Keranjang pesanan Anda masih kosong. Silakan pilih ban forklift dari katalog terlebih dahulu.
                            </p>
                            <button
                              type="button"
                              onClick={() => navigateTo('products')}
                              className="px-6 py-3 rounded-xl bg-brand-red text-white font-bold text-sm"
                            >
                              Buka Katalog Ban (24 Seri)
                            </button>
                          </div>
                        ) : (
                          cart.map((item, idx) => (
                            <div
                              key={`${item.productId}-${item.size}`}
                              className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs"
                            >
                              <div className="flex items-center gap-4">
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  onError={(e) => {
                                    e.currentTarget.src = FALLBACK_IMG;
                                  }}
                                  className="w-20 h-20 rounded-xl object-cover bg-slate-900 shrink-0"
                                />
                                <div>
                                  <span className="font-mono text-[11px] font-bold text-brand-royal">{item.code}</span>
                                  <h4 className="font-display font-bold text-lg text-brand-blue">{item.name}</h4>
                                  <p className="text-xs text-slate-600">
                                    Ukuran: <strong className="font-mono">{item.size}</strong> &bull; Harga:{' '}
                                    <strong className="text-brand-red">{formatRupiah(item.unitPrice)}</strong> / unit
                                  </p>
                                </div>
                              </div>

                              <div className="flex items-center justify-between sm:justify-end gap-3 border-t sm:border-t-0 pt-3 sm:pt-0">
                                <div className="flex items-center border border-slate-300 rounded-xl overflow-hidden">
                                  <button
                                    type="button"
                                    onClick={() => updateCartItemQty(idx, -1)}
                                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 font-extrabold text-sm"
                                  >
                                    -
                                  </button>
                                  <span className="px-3.5 py-1.5 font-bold text-sm">{item.qty}</span>
                                  <button
                                    type="button"
                                    onClick={() => updateCartItemQty(idx, 1)}
                                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 font-extrabold text-sm"
                                  >
                                    +
                                  </button>
                                </div>
                                <div className="text-right min-w-[115px]">
                                  <div className="font-display font-bold text-sm text-brand-blue">
                                    {formatRupiah((item.unitPrice || 0) * item.qty)}
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => removeCartItem(idx)}
                                    className="text-[11px] font-bold text-brand-red hover:underline"
                                  >
                                    Hapus
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))
                        )}
                      </div>

                      {/* CHECKOUT FORM */}
                      <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-lg space-y-5">
                        <h3 className="font-display font-bold text-xl text-brand-blue border-b border-slate-100 pb-3">
                          Ringkasan &amp; Konfirmasi Transaksi
                        </h3>

                        {/* Alamat Pengiriman Aktif */}
                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="font-extrabold uppercase text-slate-400">Tujuan Pengiriman</span>
                            <button
                              type="button"
                              onClick={() => setDashboardTab('account')}
                              className="font-bold text-brand-royal hover:underline"
                            >
                              Ubah Alamat
                            </button>
                          </div>
                          <div className="font-bold text-brand-blue">{user.name}</div>
                          <div className="text-slate-600">Telp: {user.phone || 'Belum diisi'}</div>
                          <div className="text-slate-600">{user.fullAddress || 'Alamat lengkap belum diisi'}</div>
                        </div>

                        <form onSubmit={handleCheckoutCart} className="space-y-4">
                          {/* Metode Pembayaran: COD, Transfer Bank BCA, Transfer Bank Mandiri */}
                          <div>
                            <label className="block text-xs font-extrabold text-slate-700 uppercase mb-2">
                              Pilih Metode Pembayaran
                            </label>
                            <div className="space-y-2">
                              {['COD (Cash on Delivery)', 'Transfer Bank BCA', 'Transfer Bank Mandiri'].map((method) => (
                                <label
                                  key={method}
                                  className={`flex items-center justify-between p-3.5 rounded-xl border-2 cursor-pointer transition ${
                                    checkoutPaymentMethod === method
                                      ? 'border-brand-royal bg-blue-50/70'
                                      : 'border-slate-200 hover:border-slate-300'
                                  }`}
                                >
                                  <div className="flex items-center gap-2.5">
                                    <input
                                      type="radio"
                                      name="paymentMethod"
                                      value={method}
                                      checked={checkoutPaymentMethod === method}
                                      onChange={(e) => setCheckoutPaymentMethod(e.target.value)}
                                      className="accent-brand-red"
                                    />
                                    <span className="font-bold text-xs sm:text-sm text-brand-blue">{method}</span>
                                  </div>
                                  <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-white text-slate-600 border border-slate-200">
                                    {method.includes('COD') ? 'Bayar di Tempat' : 'Verifikasi Admin'}
                                  </span>
                                </label>
                              ))}
                            </div>
                          </div>

                          {/* Detail Rekening jika memilih Transfer Bank BCA atau Mandiri */}
                          {(checkoutPaymentMethod === 'Transfer Bank BCA' ||
                            checkoutPaymentMethod === 'Transfer Bank Mandiri') && (
                            <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 space-y-3 text-xs">
                              {(() => {
                                const bankKey = checkoutPaymentMethod.includes('BCA') ? 'BCA' : 'Mandiri';
                                const bank = BANK_ACCOUNTS[bankKey];
                                return (
                                  <>
                                    <div className="font-extrabold text-brand-blue uppercase">{bank.bankName}</div>
                                    <div className="flex items-center justify-between bg-white p-2.5 rounded-xl border border-blue-100">
                                      <div>
                                        <span className="block text-[10px] text-slate-400 font-bold">Nomor Rekening:</span>
                                        <span className="font-mono font-extrabold text-sm text-brand-red">
                                          {bank.accountNumber}
                                        </span>
                                      </div>
                                      <button
                                        type="button"
                                        onClick={() => copyAccountNumber(bank.accountNumber)}
                                        className="px-3 py-1.5 rounded-lg bg-brand-blue text-white font-bold text-[11px]"
                                      >
                                        {copiedAccountText === bank.accountNumber ? 'Tersalin!' : 'Salin'}
                                      </button>
                                    </div>
                                    <div className="text-slate-700">
                                      Atas Nama: <strong>{bank.accountHolder}</strong> ({bank.branch})
                                    </div>
                                    <div>
                                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                                        Nama Pengirim / Rekening Perusahaan Anda
                                      </label>
                                      <input
                                        type="text"
                                        required
                                        value={transferSenderName}
                                        onChange={(e) => setTransferSenderName(e.target.value)}
                                        placeholder="Nama pemilik rekening pengirim"
                                        className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold outline-none"
                                      />
                                    </div>
                                  </>
                                );
                              })()}
                            </div>
                          )}

                          <div>
                            <label className="block text-xs font-extrabold text-slate-700 uppercase mb-1">
                              Catatan Pengiriman (Opsional)
                            </label>
                            <textarea
                              rows="2"
                              value={checkoutNotes}
                              onChange={(e) => setCheckoutNotes(e.target.value)}
                              placeholder="Contoh: Kirim ke pos security gudang B..."
                              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs outline-none"
                            />
                          </div>

                          <div className="pt-3 border-t border-slate-100 space-y-1.5 text-sm">
                            <div className="flex justify-between text-slate-600">
                              <span>Ongkos Kirim (Area Jabodetabek)</span>
                              <span className="font-extrabold text-emerald-600">GRATIS (Rp 0)</span>
                            </div>
                            <div className="flex justify-between items-baseline pt-1">
                              <span className="font-bold text-brand-blue">Total Pembayaran</span>
                              <span className="font-display font-bold text-2xl text-brand-red">
                                {formatRupiah(totalCartAmount)}
                              </span>
                            </div>
                          </div>

                          <button
                            type="submit"
                            disabled={cart.length === 0}
                            className="w-full py-4 rounded-xl bg-brand-red hover:bg-brand-redHover disabled:opacity-50 text-white font-bold text-sm uppercase tracking-wider shadow-lg transition"
                          >
                            Buat Pesanan &amp; Terbitkan Kode Pesanan
                          </button>
                        </form>
                      </div>
                    </div>
                  )}

                  {/* TAB 3: PENGATURAN AKUN & ALAMAT PENGIRIMAN */}
                  {dashboardTab === 'account' && (
                    <div className="max-w-2xl bg-white rounded-3xl p-7 sm:p-9 border border-slate-200 shadow-lg">
                      <h2 className="font-display font-bold text-2xl text-brand-blue mb-1">
                        Pengaturan Akun &amp; Alamat Pengiriman
                      </h2>
                      <p className="text-xs text-slate-500 mb-6">
                        Lengkapi Nama Lengkap, Nomor Telepon, dan Alamat Lengkap Anda untuk kelancaran pengiriman ban forklift.
                      </p>

                      <form onSubmit={handleSaveAccountSettings} className="space-y-4">
                        <div>
                          <label className="block text-xs font-extrabold text-slate-700 uppercase mb-1">Nama Lengkap / PIC</label>
                          <input
                            type="text"
                            required
                            value={accountForm.fullName}
                            onChange={(e) => setAccountForm((prev) => ({ ...prev, fullName: e.target.value }))}
                            className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-semibold outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-extrabold text-slate-700 uppercase mb-1">
                            Nama Perusahaan / Gudang
                          </label>
                          <input
                            type="text"
                            value={accountForm.company}
                            onChange={(e) => setAccountForm((prev) => ({ ...prev, company: e.target.value }))}
                            className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-semibold outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-extrabold text-slate-700 uppercase mb-1">
                            Nomor Telepon / WhatsApp Aktif
                          </label>
                          <input
                            type="tel"
                            required
                            value={accountForm.phone}
                            onChange={(e) => setAccountForm((prev) => ({ ...prev, phone: e.target.value }))}
                            placeholder="0812-xxxx-xxxx"
                            className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-semibold outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-extrabold text-slate-700 uppercase mb-1">
                            Alamat Lengkap Pengiriman
                          </label>
                          <textarea
                            rows="3"
                            required
                            value={accountForm.fullAddress}
                            onChange={(e) => setAccountForm((prev) => ({ ...prev, fullAddress: e.target.value }))}
                            placeholder="Nama Jalan, Blok/Nomor Gudang, Kawasan Industri, Kecamatan, Kota, Kode Pos"
                            className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm outline-none"
                          />
                        </div>

                        <button
                          type="submit"
                          className="px-7 py-3.5 rounded-xl bg-brand-blue hover:bg-brand-royal text-white font-bold text-sm uppercase tracking-wider shadow-lg transition"
                        >
                          Simpan Pengaturan Akun
                        </button>
                      </form>
                    </div>
                  )}
                </section>
              </>
            )}
          </>
        )}
      </main>

      {/* =================================================================== */}
      {/* FOOTER DENGAN LOGO RESMI FORKTIRE INDUSTRIAL PRO                    */}
      {/* =================================================================== */}
      <footer className="bg-brand-blue text-white border-t-4 border-brand-red mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="space-y-4">
              <button type="button" onClick={() => navigateTo('home')} className="inline-flex items-center focus:outline-none">
                <ForktireLogo variant="footer" className="h-12 sm:h-14 w-auto" />
              </button>
              <p className="text-sm text-blue-100 leading-relaxed">
                Inovasi rekayasa kompon ban forklift berdaya tahan tinggi untuk efisiensi operasional gudang, pelabuhan, dan
                manufaktur berat. Mendukung layanan Tukar Tambah 3 Bahan Bakar &amp; Jual Ban Bekas Kami Beli.
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-bold text-white border border-white/20">
                  ISO 9001:2015
                </span>
                <span className="px-3 py-1 rounded-full bg-brand-red/20 text-xs font-bold text-red-200 border border-brand-red/40">
                  Gratis Ongkir Jabodetabek
                </span>
              </div>
            </div>

            <div>
              <h4 className="font-display font-bold text-base uppercase tracking-wider text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-brand-red rounded-full" />
                Kategori Produk Ban
              </h4>
              <ul className="space-y-2.5 text-sm text-blue-100">
                <li>
                  <button type="button" onClick={() => filterAndGoProducts('Solid')} className="hover:text-brand-red transition">
                    Ban Solid Resilient (Anti Bocor)
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => filterAndGoProducts('Pneumatic')} className="hover:text-brand-red transition">
                    Ban Pneumatic Heavy-Duty
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => filterAndGoProducts('Non-Marking')} className="hover:text-brand-red transition">
                    Ban Non-Marking (Clean Warehouse)
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => filterAndGoProducts('Press-On')} className="hover:text-brand-red transition">
                    Ban Press-On Band (Cushion)
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-display font-bold text-base uppercase tracking-wider text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-brand-red rounded-full" />
                Layanan &amp; Perusahaan
              </h4>
              <ul className="space-y-2.5 text-sm text-blue-100">
                <li>
                  <button type="button" onClick={() => navigateTo('trade-in', 'fuel')} className="hover:text-brand-red transition">
                    Tukar Tambah 3 Bahan Bakar
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigateTo('trade-in', 'buy-used')} className="hover:text-brand-red transition">
                    Jual Ban Bekas Kami Beli
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigateTo('about')} className="hover:text-brand-red transition">
                    Tentang Kami &amp; Fasilitas
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => openAuthModal('login')} className="hover:text-brand-red transition">
                    Portal Mitra &amp; Dashboard
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-display font-bold text-base uppercase tracking-wider text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-brand-red rounded-full" />
                Pencari Spesifikasi Ban
              </h4>
              <p className="text-sm text-blue-100 mb-4">
                Temukan kecocokan ukuran velg, kapasitas beban, dan kompon ban dari 24 seri berdasarkan penggerak forklift Anda.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(true);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full py-3 px-4 rounded-xl bg-white text-brand-blue hover:bg-brand-red hover:text-white font-bold text-sm transition flex items-center justify-center gap-2 shadow-lg"
              >
                <span>Buka Pencari Ban Kebutuhan</span>
              </button>
            </div>
          </div>

          <div className="border-t border-blue-900 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-200">
            <p>&copy; 2026 FORKTIRE PRO Industrial Tire Systems. Hak Cipta Dilindungi Undang-Undang.</p>
            <div className="flex items-center gap-6">
              <button type="button" onClick={() => navigateTo('products')} className="hover:text-white transition">
                Katalog 24 Seri
              </button>
              <button type="button" onClick={() => navigateTo('trade-in', 'buy-used')} className="hover:text-white transition">
                Jual Ban Bekas Kami Beli
              </button>
              <button type="button" onClick={() => navigateTo('about')} className="hover:text-white transition">
                Tentang Kami
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* =================================================================== */}
      {/* MODAL LOGIN & DAFTAR (WAJIB SEBELUM TRANSAKSI)                      */}
      {/* =================================================================== */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-200 animate-slide-down my-8">
            <div className="bg-brand-blue px-6 py-6 text-white relative">
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-brand-red via-white to-brand-royal" />
              <button
                type="button"
                onClick={() => setAuthModalOpen(false)}
                className="absolute top-5 right-5 text-blue-200 hover:text-white"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
              <span className="inline-block px-2.5 py-1 rounded-md bg-brand-red text-[11px] font-bold uppercase tracking-wider mb-2">
                Akses Transaksi &amp; Dashboard
              </span>
              <h3 className="font-display font-bold text-2xl">{authModalTitle}</h3>
              <p className="text-xs text-blue-200 mt-1">
                Silakan masuk atau daftar terlebih dahulu sebelum melakukan pemesanan ban, tukar tambah, atau penjualan ban
                bekas.
              </p>
            </div>

            <div className="grid grid-cols-2 border-b border-slate-200 bg-slate-50">
              <button
                type="button"
                onClick={() => setAuthTab('login')}
                className={`py-3.5 text-sm font-bold border-b-2 transition ${
                  authTab === 'login' ? 'border-brand-red text-brand-blue bg-white' : 'border-transparent text-slate-500'
                }`}
              >
                Masuk (Login)
              </button>
              <button
                type="button"
                onClick={() => setAuthTab('register')}
                className={`py-3.5 text-sm font-bold border-b-2 transition ${
                  authTab === 'register' ? 'border-brand-red text-brand-blue bg-white' : 'border-transparent text-slate-500'
                }`}
              >
                Daftar Baru
              </button>
            </div>

            {authTab === 'login' ? (
              <form onSubmit={handleLoginSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Email Perusahaan / Pribadi</label>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="nama@perusahaan.co.id"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-brand-royal outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Kata Sandi</label>
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-brand-royal outline-none text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-bold text-sm uppercase tracking-wider shadow-lg transition"
                >
                  Masuk &amp; Buka Dashboard
                </button>

                <button
                  type="button"
                  onClick={() => handleGoogleAuth('login')}
                  className="w-full py-3 px-4 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-bold text-sm shadow-xs transition flex items-center justify-center gap-3"
                >
                  <span>Masuk dengan Google</span>
                </button>

                <div className="pt-2 border-t border-slate-100 text-center">
                  <button
                    type="button"
                    onClick={quickDemoLogin}
                    className="text-xs font-bold text-brand-royal hover:text-brand-red underline"
                  >
                    Gunakan Akun Demo Instan (1-Klik Masuk)
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="p-6 space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Nama Lengkap / PIC</label>
                  <input
                    type="text"
                    required
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="Budi Santoso"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Nama Perusahaan / Gudang</label>
                  <input
                    type="text"
                    required
                    value={regCompany}
                    onChange={(e) => setRegCompany(e.target.value)}
                    placeholder="PT Logistik Nusantara Jaya"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Nomor Telepon / WhatsApp</label>
                  <input
                    type="tel"
                    required
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    placeholder="0812-xxxx-xxxx"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Alamat Lengkap Pengiriman</label>
                  <input
                    type="text"
                    required
                    value={regAddress}
                    onChange={(e) => setRegAddress(e.target.value)}
                    placeholder="Kawasan Industri, Kota, Kode Pos"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="budi@logistiknusantara.co.id"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Buat Kata Sandi</label>
                  <input
                    type="password"
                    required
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="Minimal 6 karakter"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-brand-blue hover:bg-brand-royal text-white font-bold text-sm uppercase tracking-wider shadow-lg transition"
                >
                  Daftar &amp; Masuk Dashboard
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* CUSTOM NOTIFICATION MODAL (PENGGANTI ALERT)                         */}
      {/* =================================================================== */}
      {notifModal.open && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border-t-4 border-emerald-500 animate-slide-down text-center">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 mx-auto flex items-center justify-center mb-4">
              <svg className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h4 className="font-display font-bold text-2xl text-brand-blue mb-2">{notifModal.title}</h4>
            <p
              className="text-sm text-slate-600 leading-relaxed mb-6"
              dangerouslySetInnerHTML={{ __html: notifModal.message }}
            />
            <div className="flex flex-col gap-2.5">
              {notifModal.waLink && (
                <a
                  href={notifModal.waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition flex items-center justify-center gap-2 shadow-lg"
                >
                  <span>Buka Chat WhatsApp</span>
                </a>
              )}
              <div className="flex gap-2.5 justify-center">
                {user && totalCartQty > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setNotifModal((prev) => ({ ...prev, open: false }));
                      setDashboardTab('cart');
                      navigateTo('dashboard');
                    }}
                    className="flex-1 px-4 py-3 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-bold text-xs sm:text-sm transition"
                  >
                    Lihat Keranjang ({totalCartQty})
                  </button>
                )}
                {user && (
                  <button
                    type="button"
                    onClick={() => {
                      setNotifModal((prev) => ({ ...prev, open: false }));
                      navigateTo('dashboard');
                    }}
                    className="flex-1 px-4 py-3 rounded-xl bg-brand-blue hover:bg-brand-royal text-white font-bold text-xs sm:text-sm transition"
                  >
                    Buka Dashboard
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setNotifModal((prev) => ({ ...prev, open: false }))}
                  className="flex-1 px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs sm:text-sm transition"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}