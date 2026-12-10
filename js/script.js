/* ==========================================================================
   SMA CENDIKIA — script.js
   --------------------------------------------------------------------------
   JavaScript ringan tanpa dependensi. Berisi:
   1. Toggle menu hamburger untuk layar kecil
   2. Bayangan header saat halaman digulir
   3. Filter kategori galeri
   4. Validasi formulir kontak + notifikasi alert
   5. Dialog simulasi PPDB + validasi formulir
   6. Pembaruan tahun otomatis pada footer

   Catatan untuk anggota kelompok:
   - Semua elemen dicari berdasarkan ID/class yang dipakai di HTML.
   - Jika ingin menambah kategori galeri, cukup tambah atribut
     data-category pada item dan tombol data-filter yang sesuai.
   ========================================================================== */

'use strict';

document.addEventListener('DOMContentLoaded', function () {
  /* ========================================================================
     1. MENU NAVIGASI SELULER
     ======================================================================== */
  const header = document.querySelector('.site-header');
  const navToggle = document.querySelector('.nav-toggle');
  const primaryNav = document.getElementById('primaryNav');

  if (header && navToggle && primaryNav) {
    const setMenuState = function (isOpen) {
      header.classList.toggle('nav-open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute(
        'aria-label',
        isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'
      );
    };

    navToggle.addEventListener('click', function () {
      const isOpen = !header.classList.contains('nav-open');
      setMenuState(isOpen);
    });

    // Menu otomatis tertutup setelah pengguna memilih tautan.
    primaryNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuState(false);
      });
    });

    // Menutup menu saat klik di luar area header.
    document.addEventListener('click', function (event) {
      if (!header.classList.contains('nav-open')) return;
      if (!header.contains(event.target)) setMenuState(false);
    });

    // Menutup menu dengan tombol Escape dan mengembalikan fokus.
    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape' || !header.classList.contains('nav-open')) return;
      setMenuState(false);
      navToggle.focus();
    });

    // Jika layar diperbesar ke ukuran desktop, pastikan menu tertutup.
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 960) setMenuState(false);
    });
  }

  /* ========================================================================
     2. BAYANGAN HEADER SAAT DIGULIR
     ======================================================================== */
  if (header) {
    const updateHeader = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };

    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  /* ========================================================================
     3. FILTER KATEGORI GALERI
     ======================================================================== */
  const galleryGrid = document.getElementById('galleryGrid');
  const galleryButtons = document.querySelectorAll('.filter-btn[data-filter]');
  const galleryStatus = document.getElementById('galleryStatus');

  if (galleryGrid && galleryButtons.length) {
    const galleryItems = Array.from(galleryGrid.querySelectorAll('.gallery-item'));

    const filterGallery = function (filter) {
      let visibleCount = 0;

      galleryItems.forEach(function (item) {
        const isVisible = filter === 'all' || item.dataset.category === filter;
        item.hidden = !isVisible;
        if (isVisible) visibleCount += 1;
      });

      if (galleryStatus) {
        galleryStatus.textContent =
          'Menampilkan ' + visibleCount + ' dari ' + galleryItems.length + ' foto.';
      }
    };

    galleryButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        galleryButtons.forEach(function (otherButton) {
          otherButton.classList.remove('is-active');
          otherButton.setAttribute('aria-pressed', 'false');
        });

        button.classList.add('is-active');
        button.setAttribute('aria-pressed', 'true');
        filterGallery(button.dataset.filter);
      });
    });
  }

  /* ========================================================================
     UTILITAS VALIDASI FORMULIR
     ======================================================================== */
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Menampilkan/menghapus pesan error pada satu kolom formulir.
  function setFieldError(field, message) {
    if (!field) return;

    const errorElement = document.querySelector('[data-error-for="' + field.id + '"]');
    if (errorElement) errorElement.textContent = message;

    field.classList.toggle('is-invalid', Boolean(message));
    if (message) {
      field.setAttribute('aria-invalid', 'true');
    } else {
      field.removeAttribute('aria-invalid');
    }
  }

  // Membersihkan semua pesan error pada formulir.
  function clearFormErrors(form) {
    form.querySelectorAll('.is-invalid').forEach(function (field) {
      field.classList.remove('is-invalid');
      field.removeAttribute('aria-invalid');
    });

    form.querySelectorAll('.field-error').forEach(function (errorElement) {
      errorElement.textContent = '';
    });
  }

  function isValidEmail(value) {
    return emailPattern.test(value);
  }

  /* ========================================================================
     4. VALIDASI FORMULIR KONTAK
     ======================================================================== */
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    const contactNama = document.getElementById('contactNama');
    const contactEmail = document.getElementById('contactEmail');
    const contactSubjek = document.getElementById('contactSubjek');
    const contactPesan = document.getElementById('contactPesan');
    const contactFields = [contactNama, contactEmail, contactSubjek, contactPesan];

    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      clearFormErrors(contactForm);

      let firstInvalid = null;

      const markInvalid = function (field, message) {
        setFieldError(field, message);
        if (!firstInvalid) firstInvalid = field;
      };

      if (contactNama.value.trim().length < 3) {
        markInvalid(contactNama, 'Mohon isi nama lengkap minimal 3 karakter.');
      }

      if (!isValidEmail(contactEmail.value.trim())) {
        markInvalid(contactEmail, 'Masukkan alamat email yang valid, misalnya nama@email.com.');
      }

      if (!contactSubjek.value) {
        markInvalid(contactSubjek, 'Silakan pilih topik pesan.');
      }

      if (contactPesan.value.trim().length < 10) {
        markInvalid(contactPesan, 'Isi pesan minimal 10 karakter agar kami dapat memahaminya.');
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const topikTerpilih = contactSubjek.options[contactSubjek.selectedIndex].text;

      window.alert(
        'Terima kasih, ' +
          contactNama.value.trim() +
          '.\n\n' +
          'Pesan Anda dengan topik "' +
          topikTerpilih +
          '" telah kami terima. Tim SMA Cendikia akan menindaklanjuti melalui email dalam 1×24 jam.\n\n' +
          'Catatan: formulir ini merupakan simulasi untuk keperluan tugas, sehingga pesan tidak benar-benar dikirim ke server.'
      );

      contactForm.reset();
      clearFormErrors(contactForm);
    });

    // Pesan error langsung hilang saat pengguna memperbaiki kolom.
    contactFields.forEach(function (field) {
      const eventName = field.tagName === 'SELECT' ? 'change' : 'input';
      field.addEventListener(eventName, function () {
        if (field.classList.contains('is-invalid')) setFieldError(field, '');
      });
    });
  }

  /* ========================================================================
     5. DIALOG SIMULASI PPDB
     ======================================================================== */
  const ppdbDialog = document.getElementById('ppdbDialog');
  const ppdbForm = document.getElementById('ppdbForm');
  const openPpdbButtons = document.querySelectorAll('[data-open-ppdb]');
  const closePpdbButtons = document.querySelectorAll('[data-close-ppdb]');

  function openPpdbDialog() {
    if (!ppdbDialog) return;

    if (typeof ppdbDialog.showModal === 'function') {
      if (!ppdbDialog.open) ppdbDialog.showModal();
    } else {
      // Cadangan untuk browser lama yang belum mendukung <dialog>.
      ppdbDialog.setAttribute('open', '');
    }

    document.body.classList.add('dialog-open');

    const firstField = ppdbDialog.querySelector('input');
    if (firstField) {
      window.setTimeout(function () {
        firstField.focus();
      }, 60);
    }
  }

  function closePpdbDialog() {
    if (!ppdbDialog) return;

    if (typeof ppdbDialog.close === 'function' && ppdbDialog.open) {
      ppdbDialog.close();
    } else {
      ppdbDialog.removeAttribute('open');
    }

    document.body.classList.remove('dialog-open');
  }

  openPpdbButtons.forEach(function (button) {
    button.addEventListener('click', openPpdbDialog);
  });

  closePpdbButtons.forEach(function (button) {
    button.addEventListener('click', closePpdbDialog);
  });

  if (ppdbDialog) {
    // Menjaga kelas body tetap sinkron bila dialog ditutup dengan Escape.
    ppdbDialog.addEventListener('close', function () {
      document.body.classList.remove('dialog-open');
    });

    // Menutup dialog saat area backdrop diklik, bukan saat konten diklik.
    ppdbDialog.addEventListener('click', function (event) {
      if (event.target !== ppdbDialog) return;

      const rect = ppdbDialog.getBoundingClientRect();
      const isInside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;

      if (!isInside) closePpdbDialog();
    });
  }

  if (ppdbForm) {
    const ppdbNama = document.getElementById('ppdbNama');
    const ppdbNisn = document.getElementById('ppdbNisn');
    const ppdbSekolah = document.getElementById('ppdbSekolah');
    const ppdbJalur = document.getElementById('ppdbJalur');
    const ppdbTelepon = document.getElementById('ppdbTelepon');
    const ppdbEmail = document.getElementById('ppdbEmail');
    const ppdbSetuju = document.getElementById('ppdbSetuju');
    const ppdbFields = [
      ppdbNama,
      ppdbNisn,
      ppdbSekolah,
      ppdbJalur,
      ppdbTelepon,
      ppdbEmail,
      ppdbSetuju
    ];

    ppdbForm.addEventListener('submit', function (event) {
      event.preventDefault();
      clearFormErrors(ppdbForm);

      let firstInvalid = null;

      const markInvalid = function (field, message) {
        setFieldError(field, message);
        if (!firstInvalid) firstInvalid = field;
      };

      if (ppdbNama.value.trim().length < 3) {
        markInvalid(ppdbNama, 'Mohon isi nama lengkap minimal 3 karakter.');
      }

      if (!/^\d{10}$/.test(ppdbNisn.value.trim())) {
        markInvalid(ppdbNisn, 'NISN harus terdiri atas tepat 10 digit angka.');
      }

      if (ppdbSekolah.value.trim().length < 5) {
        markInvalid(ppdbSekolah, 'Mohon isi nama asal sekolah dengan lengkap.');
      }

      if (!ppdbJalur.value) {
        markInvalid(ppdbJalur, 'Silakan pilih jalur pendaftaran.');
      }

      if (!/^0\d{9,13}$/.test(ppdbTelepon.value.replace(/\D/g, ''))) {
        markInvalid(ppdbTelepon, 'Masukkan nomor WhatsApp aktif dengan format 08xxxxxxxxxx.');
      }

      if (!isValidEmail(ppdbEmail.value.trim())) {
        markInvalid(ppdbEmail, 'Masukkan alamat email yang valid.');
      }

      if (!ppdbSetuju.checked) {
        markInvalid(
          ppdbSetuju,
          'Centang pernyataan bahwa data yang diisi benar dan formulir ini hanya simulasi.'
        );
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const nomorSimulasi = 'PPDB-2027-' + Math.floor(1000 + Math.random() * 9000);
      const jalurTerpilih = ppdbJalur.options[ppdbJalur.selectedIndex].text;

      window.alert(
        'Simulasi pendaftaran berhasil!\n\n' +
          'Nomor pendaftaran: ' +
          nomorSimulasi +
          '\nNama: ' +
          ppdbNama.value.trim() +
          '\nJalur: ' +
          jalurTerpilih +
          '\n\nCatatan: Data ini hanya simulasi dan tidak dikirim ke sekolah. Silakan hubungi panitia PPDB untuk pendaftaran resmi.'
      );

      ppdbForm.reset();
      clearFormErrors(ppdbForm);
      closePpdbDialog();
    });

    // Membersihkan error saat nilai kolom diperbaiki.
    ppdbFields.forEach(function (field) {
      ['input', 'change'].forEach(function (eventName) {
        field.addEventListener(eventName, function () {
          if (field.classList.contains('is-invalid')) setFieldError(field, '');
        });
      });
    });
  }

  /* ========================================================================
     6. TAHUN OTOMATIS PADA FOOTER
     ======================================================================== */
  document.querySelectorAll('[data-current-year]').forEach(function (element) {
    element.textContent = String(new Date().getFullYear());
  });
});
