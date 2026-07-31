/* ============================================================
   common.js
   ============================================================ */

async function loadSidebar() {
  const container = document.getElementById('sidebar-container');
  if (!container) return;

  try {
    const res = await fetch('partials/sidebar.html');
    const html = await res.text();
    container.innerHTML = html;
  } catch (err) {
    console.error('تعذر تحميل الـ Sidebar. تأكدي إنك بتشغلي المشروع عن طريق Live Server.', err);
    return;
  }

  highlightActiveLink();
  setupAvatarUpload();
  setupLogout();
  setupMobileMenu();   // <-- ضيفي السطر ده
}

function setupLogout() {
  const logoutLink = document.getElementById('logoutLink');
  const logoutModalEl = document.getElementById('logoutModal');
  const confirmLogoutBtn = document.getElementById('confirmLogoutBtn');

  if (!logoutLink || !logoutModalEl || !confirmLogoutBtn) return;

  const logoutModal = new bootstrap.Modal(logoutModalEl);

  logoutLink.addEventListener('click', (e) => {
    e.preventDefault();
    logoutModal.show();
  });

  confirmLogoutBtn.addEventListener('click', () => {
    window.location.href = 'login.html';
  });
}

function highlightActiveLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  document.querySelectorAll('.side-nav li').forEach(li => {
    if (li.dataset.page === currentPage) {
      li.classList.add('active');
    } else {
      li.classList.remove('active');
    }
  });
}

function setupAvatarUpload() {
  const avatarEditBtn = document.getElementById('avatarEditBtn');
  const avatarInput = document.getElementById('avatarInput');
  const avatarImg = document.getElementById('avatarImg');

  if (!avatarEditBtn || !avatarInput || !avatarImg) return;

  avatarEditBtn.addEventListener('click', () => avatarInput.click());

  avatarInput.addEventListener('change', (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onload = (ev) => {
        avatarImg.src = ev.target.result;
      };

      reader.readAsDataURL(file);
    }
  });
}

/* ===========================
   Mobile Menu
=========================== */

function setupMobileMenu() {

  const mobileMenu = document.getElementById("mobileMenu");

  if (!mobileMenu) return;

  const currentPage =
    window.location.pathname.split('/').pop() || 'index.html';

  mobileMenu.value = currentPage;

  mobileMenu.addEventListener("change", function () {

    if (this.value === "logout") {

      const logoutModal = new bootstrap.Modal(
        document.getElementById("logoutModal")
      );

      logoutModal.show();

    } else {

      window.location.href = this.value;

    }

  });

}

document.addEventListener('DOMContentLoaded', loadSidebar);