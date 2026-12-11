/* ==========================================================================
   NOR KULTURSENTER HARSTAD - ROLE-BASED ADMIN AUTHENTICATION & USER MANAGER
   - Discreet Lock Icon Access (Not visible in public navigation bar)
   - Master Super Admin: Username "Admin", Password "acct1977" (SHA-256 verified)
   - Granular Permissions: manage_news, manage_prayer, manage_members, manage_users
   ========================================================================== */

(function () {
  const USERS_STORAGE_KEY = "nkh_rbac_users_v2";
  const SESSION_STORAGE_KEY = "nkh_admin_session_v2";
  const MASTER_HASH = "f4051c9f898eda63e3871393a745232e6dea42cc01114b8d675af9098b32e9b8"; // SHA-256("acct1977")

  // Pure-JS SHA-256 so password hashing works identically on file://, http://, and https://
  function sha256Hex(ascii) {
    function rightRotate(value, amount) {
      return (value >>> amount) | (value << (32 - amount));
    }
    const mathPow = Math.pow;
    const maxWord = mathPow(2, 32);
    let result = "";
    const words = [];
    const asciiBitLength = ascii.length * 8;
    const hash = [];
    const k = [];
    let primeCounter = 0;
    const isComposite = {};

    for (let candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (let i = 0; i < 313; i += candidate) {
          isComposite[i] = candidate;
        }
        hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
      }
    }

    ascii += "\x80";
    while ((ascii.length % 64) - 56) ascii += "\x00";
    for (let i = 0; i < ascii.length; i++) {
      const j = ascii.charCodeAt(i);
      words[i >> 2] |= j << (((3 - i) % 4) * 8);
    }
    words[words.length] = (asciiBitLength / maxWord) | 0;
    words[words.length] = asciiBitLength;

    for (let j = 0; j < words.length; ) {
      const w = words.slice(j, (j += 16));
      const oldHash = hash.slice(0);
      for (let i = 0; i < 64; i++) {
        const w15 = w[i - 15], w2 = w[i - 2];
        const a = hash[0], e = hash[4];
        const temp1 =
          hash[7] +
          (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
          ((e & hash[5]) ^ (~e & hash[6])) +
          k[i] +
          (w[i] =
            i < 16
              ? w[i]
              : (w[i - 16] +
                  (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                  w[i - 7] +
                  (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
                0);
        const temp2 =
          (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
          ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash.unshift((temp1 + temp2) | 0);
        hash[4] = (hash[4] + temp1) | 0;
        hash.pop();
      }
      for (let i = 0; i < 8; i++) {
        hash[i] = (hash[i] + oldHash[i]) | 0;
      }
    }
    for (let i = 0; i < 8; i++) {
      for (let j = 3; j + 1; j--) {
        const b = (hash[i] >> (j * 8)) & 255;
        result += (b < 16 ? 0 : "") + b.toString(16);
      }
    }
    return result;
  }

  function loadUsers() {
    let users = [];
    try {
      users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || "[]");
    } catch (e) {
      users = [];
    }
    // Guarantee Master Admin always exists with full permissions
    const masterIdx = users.findIndex((u) => u.username.toLowerCase() === "admin");
    const defaultMaster = {
      id: "master-admin",
      username: "Admin",
      fullName: "Hovedadministrator (Admin)",
      passwordHash: MASTER_HASH,
      isMaster: true,
      permissions: {
        manage_news: true,
        manage_prayer: true,
        manage_members: true,
        manage_users: true
      }
    };
    if (masterIdx === -1) {
      users.unshift(defaultMaster);
      saveUsers(users);
    } else {
      // Ensure Master Admin keeps full privileges
      users[masterIdx].isMaster = true;
      users[masterIdx].permissions = {
        manage_news: true,
        manage_prayer: true,
        manage_members: true,
        manage_users: true
      };
      if (!users[masterIdx].passwordHash) {
        users[masterIdx].passwordHash = MASTER_HASH;
      }
      saveUsers(users);
    }
    return users;
  }

  function saveUsers(users) {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  }

  function getCurrentSession() {
    const raw = sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    try {
      const sess = JSON.parse(raw);
      const users = loadUsers();
      const freshUser = users.find((u) => u.id === sess.id);
      return freshUser || null;
    } catch (e) {
      return null;
    }
  }

  function hasPermission(permKey) {
    const user = getCurrentSession();
    if (!user) return false;
    if (user.isMaster) return true;
    return Boolean(user.permissions && user.permissions[permKey]);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function updateLockIndicator() {
    const lockBtn = document.getElementById("admin-lock-btn");
    if (!lockBtn) return;
    const sess = getCurrentSession();
    lockBtn.classList.toggle("authenticated", Boolean(sess));
    lockBtn.title = sess
      ? `Innlogget: ${sess.fullName} (Klikk for administrasjon)`
      : "Administrasjon (Innlogging kreves)";
  }

  function openLoginModal() {
    const loginModal = document.getElementById("admin-login-modal");
    const errEl = document.getElementById("admin-login-error");
    const form = document.getElementById("admin-login-form");
    if (errEl) errEl.style.display = "none";
    if (form) form.reset();
    if (loginModal) loginModal.classList.add("open");
    setTimeout(() => document.getElementById("login-username")?.focus(), 60);
  }

  function openAdminDashboard() {
    const user = getCurrentSession();
    if (!user) {
      openLoginModal();
      return;
    }

    const modal = document.getElementById("adminModal");
    if (!modal) return;

    const userBanner = document.getElementById("admin-current-user-label");
    if (userBanner) {
      userBanner.textContent = `${user.fullName} (@${user.username})`;
    }

    // Configure visible tabs according to user permissions
    const tabConfig = [
      { btnId: "admin-tab-news", panelId: "admin-panel-news", perm: "manage_news" },
      { btnId: "admin-tab-prayer", panelId: "admin-panel-prayer", perm: "manage_prayer" },
      { btnId: "admin-tab-members", panelId: "admin-panel-members", perm: "manage_members" },
      { btnId: "admin-tab-users", panelId: "admin-panel-users", perm: "manage_users" }
    ];

    let firstAllowedTab = null;
    tabConfig.forEach((t) => {
      const btn = document.getElementById(t.btnId);
      const panel = document.getElementById(t.panelId);
      const allowed = hasPermission(t.perm);
      if (btn) btn.style.display = allowed ? "inline-block" : "none";
      if (panel) panel.style.display = "none";
      if (btn) btn.classList.remove("active");
      if (allowed && !firstAllowedTab) firstAllowedTab = t;
    });

    if (firstAllowedTab) {
      activateAdminTab(firstAllowedTab.btnId, firstAllowedTab.panelId);
    }

    if (hasPermission("manage_prayer") && window.TawkitEngine) {
      const offsets = window.TawkitEngine.getIqamahOffsets();
      ["fajr", "dhuhr", "asr", "maghrib", "isha"].forEach((k) => {
        const inp = document.getElementById(`iqamah-input-${k}`);
        if (inp) inp.value = offsets[k];
      });
    }

    if (hasPermission("manage_news") && window.renderAdminNewsList) {
      window.renderAdminNewsList();
    }

    if (hasPermission("manage_members")) {
      renderMembersTable();
    }

    if (hasPermission("manage_users")) {
      renderUsersList();
    }

    modal.classList.add("open");
  }

  function activateAdminTab(btnId, panelId) {
    ["admin-tab-news", "admin-tab-prayer", "admin-tab-members", "admin-tab-users"].forEach((id) => {
      document.getElementById(id)?.classList.remove("active");
    });
    ["admin-panel-news", "admin-panel-prayer", "admin-panel-members", "admin-panel-users"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.style.display = "none";
    });
    document.getElementById(btnId)?.classList.add("active");
    const targetPanel = document.getElementById(panelId);
    if (targetPanel) targetPanel.style.display = "block";
  }

  function renderMembersTable() {
    const container = document.getElementById("admin-members-list");
    if (!container) return;
    let members = [];
    try {
      members = JSON.parse(localStorage.getItem("nkh_members_log") || "[]");
    } catch (e) {
      members = [];
    }
    if (!members.length) {
      container.innerHTML = `<p style="color:var(--muted);font-size:0.9rem;">Ingen BankID-registreringer eller utmeldinger registrert ennå.</p>`;
      return;
    }
    container.innerHTML = members
      .slice()
      .reverse()
      .map(
        (m) => `
      <div class="admin-list-item">
        <div>
          <strong>${escapeHtml(m.name)}</strong> <span class="perm-badge">${escapeHtml(m.action)}</span>
          <div style="font-size:0.82rem;color:var(--muted);margin-top:0.2rem;">
            Ref: <code>${escapeHtml(m.referenceId)}</code> • Født: ${escapeHtml(m.dob)} • E-post: ${escapeHtml(m.email)}
          </div>
        </div>
      </div>
    `
      )
      .join("");
  }

  function exportMembersCsv() {
    if (!hasPermission("manage_members")) return;
    const members = JSON.parse(localStorage.getItem("nkh_members_log") || "[]");
    if (!members.length) {
      alert("Ingen medlemsdata å eksportere.");
      return;
    }
    const headers = ["Reference", "Action", "Name", "DOB", "Address", "Phone", "Email", "Category", "Timestamp"];
    const lines = [headers.join(",")];
    members.forEach((m) => {
      lines.push(
        [
          m.referenceId || "",
          m.action || "",
          `"${(m.name || "").replace(/"/g, '""')}"`,
          m.dob || "",
          `"${(m.address || "").replace(/"/g, '""')}"`,
          m.phone || "",
          m.email || "",
          m.category || "",
          m.timestamp || ""
        ].join(",")
      );
    });
    const blob = new Blob(["﻿" + lines.join("
")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "medlemsregister-harstad.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  function renderUsersList() {
    const container = document.getElementById("admin-users-list");
    if (!container) return;
    const users = loadUsers();

    const permLabels = {
      manage_news: "Nyheter (الأخبار)",
      manage_prayer: "Bønnetider (المواقيت)",
      manage_members: "Medlemmer (الأعضاء)",
      manage_users: "Brukere & Tilganger (المستخدمون)"
    };

    container.innerHTML = users
      .map((u) => {
        const activePerms = Object.entries(u.permissions || {})
          .filter(([, val]) => val)
          .map(([k]) => `<span class="perm-badge">${permLabels[k] || k}</span>`)
          .join("");

        const actionsHtml = u.isMaster
          ? `<span class="perm-badge" style="background:#FEF9EC;color:var(--primary);border-color:var(--accent);">Hovedadministrator</span>`
          : `
            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
              <button type="button" class="btn btn-sm btn-outline" onclick="window.NkhAuth.toggleEditUser('${u.id}')">Rediger tilganger</button>
              <button type="button" class="btn btn-sm btn-danger" onclick="window.NkhAuth.deleteUser('${u.id}')">Slett</button>
            </div>
          `;

        const editPanel = u.isMaster
          ? ""
          : `
          <div id="edit-user-box-${u.id}" style="display:none;width:100%;margin-top:0.75rem;padding-top:0.75rem;border-top:1px dashed var(--border);">
            <div class="perm-grid" style="margin-bottom:0.65rem;">
              <label class="perm-checkbox"><input type="checkbox" id="ed-perm-news-${u.id}" ${u.permissions.manage_news ? "checked" : ""}> Nyheter (الأخبار)</label>
              <label class="perm-checkbox"><input type="checkbox" id="ed-perm-prayer-${u.id}" ${u.permissions.manage_prayer ? "checked" : ""}> Bønnetider (المواقيت)</label>
              <label class="perm-checkbox"><input type="checkbox" id="ed-perm-members-${u.id}" ${u.permissions.manage_members ? "checked" : ""}> Medlemmer (الأعضاء)</label>
              <label class="perm-checkbox"><input type="checkbox" id="ed-perm-users-${u.id}" ${u.permissions.manage_users ? "checked" : ""}> Brukere (المستخدمون)</label>
            </div>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center;">
              <input type="password" id="ed-pass-${u.id}" class="form-control" placeholder="Nytt passord (valgfritt)" style="max-width:240px;" />
              <button type="button" class="btn btn-sm btn-primary" onclick="window.NkhAuth.saveUserEdit('${u.id}')">Lagre endringer</button>
            </div>
          </div>
        `;

        return `
        <div class="admin-list-item">
          <div style="flex:1;min-width:220px;">
            <strong>${escapeHtml(u.fullName)}</strong> <span style="color:var(--muted);font-size:0.85rem;">(@${escapeHtml(u.username)})</span>
            <div>${activePerms || '<span style="font-size:0.8rem;color:var(--danger);">Ingen tilganger valgt</span>'}</div>
          </div>
          ${actionsHtml}
          ${editPanel}
        </div>
      `;
      })
      .join("");
  }

  function initAuthSystem() {
    loadUsers();
    updateLockIndicator();

    const lockBtn = document.getElementById("admin-lock-btn");
    if (lockBtn) {
      lockBtn.addEventListener("click", (e) => {
        e.preventDefault();
        if (getCurrentSession()) {
          openAdminDashboard();
        } else {
          openLoginModal();
        }
      });
    }

    // Keyboard shortcut Ctrl+Shift+A or URL hash #admin opens login/dashboard
    document.addEventListener("keydown", (e) => {
      if (e.ctrlKey && e.shiftKey && (e.key === "A" || e.key === "a")) {
        e.preventDefault();
        if (getCurrentSession()) openAdminDashboard();
        else openLoginModal();
      }
    });

    if (window.location.hash === "#admin") {
      if (getCurrentSession()) openAdminDashboard();
      else openLoginModal();
    }

    const loginModal = document.getElementById("admin-login-modal");
    const closeLoginBtn = document.getElementById("btn-close-login");
    if (closeLoginBtn && loginModal) {
      closeLoginBtn.addEventListener("click", () => loginModal.classList.remove("open"));
      loginModal.addEventListener("click", (e) => {
        if (e.target === loginModal) loginModal.classList.remove("open");
      });
    }

    const loginForm = document.getElementById("admin-login-form");
    if (loginForm) {
      loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const uname = document.getElementById("login-username").value.trim();
        const pass = document.getElementById("login-password").value;
        const errEl = document.getElementById("admin-login-error");

        const users = loadUsers();
        const candidate = users.find((u) => u.username.toLowerCase() === uname.toLowerCase());
        const inputHash = sha256Hex(pass);

        if (candidate && candidate.passwordHash === inputHash) {
          sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify({ id: candidate.id }));
          if (errEl) errEl.style.display = "none";
          loginModal.classList.remove("open");
          updateLockIndicator();
          openAdminDashboard();
        } else {
          if (errEl) errEl.style.display = "block";
        }
      });
    }

    const logoutBtn = document.getElementById("btn-admin-logout");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        sessionStorage.removeItem(SESSION_STORAGE_KEY);
        updateLockIndicator();
        document.getElementById("adminModal")?.classList.remove("open");
      });
    }

    // Tab navigation inside Admin Dashboard
    const tabMap = [
      ["admin-tab-news", "admin-panel-news"],
      ["admin-tab-prayer", "admin-panel-prayer"],
      ["admin-tab-members", "admin-panel-members"],
      ["admin-tab-users", "admin-panel-users"]
    ];
    tabMap.forEach(([bId, pId]) => {
      document.getElementById(bId)?.addEventListener("click", () => activateAdminTab(bId, pId));
    });

    // Add New User Form (Master Admin / manage_users)
    const addUserForm = document.getElementById("admin-add-user-form");
    if (addUserForm) {
      addUserForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!hasPermission("manage_users")) {
          alert("Du har ikke tilgang til å opprette brukere.");
          return;
        }
        const fullName = document.getElementById("new-user-fullname").value.trim();
        const username = document.getElementById("new-user-username").value.trim();
        const password = document.getElementById("new-user-password").value;

        if (!fullName || !username || !password) return;

        const users = loadUsers();
        if (users.some((u) => u.username.toLowerCase() === username.toLowerCase())) {
          alert("Brukernavnet er allerede i bruk. Velg et annet brukernavn.");
          return;
        }

        const newUser = {
          id: "usr-" + Date.now(),
          username,
          fullName,
          passwordHash: sha256Hex(password),
          isMaster: false,
          permissions: {
            manage_news: document.getElementById("perm-new-news").checked,
            manage_prayer: document.getElementById("perm-new-prayer").checked,
            manage_members: document.getElementById("perm-new-members").checked,
            manage_users: document.getElementById("perm-new-users").checked
          }
        };

        users.push(newUser);
        saveUsers(users);
        addUserForm.reset();
        renderUsersList();
        alert(`Brukeren "${username}" er opprettet med valgte tilganger.`);
      });
    }

    document.getElementById("btn-export-members-csv")?.addEventListener("click", exportMembersCsv);
    document.getElementById("btn-reset-harstad-prayer")?.addEventListener("click", () => {
      if (!hasPermission("manage_prayer")) return;
      if (window.TawkitEngine) {
        window.TawkitEngine.resetDefault(); if(window.renderPrayerTimes) renderPrayerTimes(); if(window.renderMonthlyPrayerTable) renderMonthlyPrayerTable();;
        alert("Bønnetider og Iqamah er tilbakestilt til standard kalibrerte Harstad-tider.");
      }
    });
  }

  window.NkhAuth = {
    init: initAuthSystem,
    hasPermission,
    getCurrentSession,
    toggleEditUser: function (userId) {
      const box = document.getElementById(`edit-user-box-${userId}`);
      if (box) box.style.display = box.style.display === "none" ? "block" : "none";
    },
    saveUserEdit: function (userId) {
      if (!hasPermission("manage_users")) return;
      const users = loadUsers();
      const idx = users.findIndex((u) => u.id === userId);
      if (idx === -1 || users[idx].isMaster) return;

      users[idx].permissions = {
        manage_news: document.getElementById(`ed-perm-news-${userId}`).checked,
        manage_prayer: document.getElementById(`ed-perm-prayer-${userId}`).checked,
        manage_members: document.getElementById(`ed-perm-members-${userId}`).checked,
        manage_users: document.getElementById(`ed-perm-users-${userId}`).checked
      };

      const newPass = document.getElementById(`ed-pass-${userId}`).value;
      if (newPass && newPass.trim().length > 0) {
        users[idx].passwordHash = sha256Hex(newPass.trim());
      }

      saveUsers(users);
      renderUsersList();
      alert("Brukerinnstillinger er oppdatert.");
    },
    deleteUser: function (userId) {
      if (!hasPermission("manage_users")) return;
      const users = loadUsers();
      const target = users.find((u) => u.id === userId);
      if (!target || target.isMaster) return;
      if (!confirm(`Er du sikker på at du vil slette brukeren "${target.username}"?`)) return;

      const filtered = users.filter((u) => u.id !== userId);
      saveUsers(filtered);
      renderUsersList();
    }
  };
})();
