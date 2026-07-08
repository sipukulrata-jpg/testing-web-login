document.addEventListener("DOMContentLoaded", () => {
  // --- AUTH CHECKER ---
  const token = sessionStorage.getItem("auth_token");
  const userEmail = sessionStorage.getItem("user_email") || "admin@example.com";
  const userName = sessionStorage.getItem("user_name") || "Administrator User";

  // If token is missing, redirect back to login (Simple client side route guard)
  if (!token) {
    alert("Access Denied. Please log in first.");
    window.location.href = "index.html";
    return;
  }

  // Populate User Profile Information
  const sidebarUserName = document.getElementById("sidebar-user-name");
  const sidebarUserEmail = document.getElementById("sidebar-user-email");
  const avatarText = document.getElementById("avatar-text");

  if (sidebarUserName) sidebarUserName.textContent = userName;
  if (sidebarUserEmail) sidebarUserEmail.textContent = userEmail;
  if (avatarText && userName) {
    // Take first letter of first and last name if possible, otherwise first character
    const initials = userName.split(" ").map(n => n[0]).join("").toUpperCase();
    avatarText.textContent = initials.slice(0, 2);
  }

  // --- RESPONSIVE SIDEBAR TOGGLE ---
  const menuToggle = document.getElementById("menu-toggle");
  const sidebar = document.getElementById("sidebar");

  if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      sidebar.classList.toggle("show");
    });
  }

  // Close sidebar on outer click (mobile screen overlay effect)
  document.addEventListener("click", (e) => {
    if (sidebar && sidebar.classList.contains("show") && !sidebar.contains(e.target) && e.target !== menuToggle) {
      sidebar.classList.remove("show");
    }
  });

  // --- USER MENU DROPDOWN ---
  const userMenuBtn = document.getElementById("user-menu-btn");
  const userDropdown = document.getElementById("user-dropdown");

  if (userMenuBtn && userDropdown) {
    userMenuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      userDropdown.classList.toggle("show");
    });
  }

  document.addEventListener("click", () => {
    if (userDropdown && userDropdown.classList.contains("show")) {
      userDropdown.classList.remove("show");
    }
  });

  // --- LOGOUT ACTION ---
  const logoutBtns = document.querySelectorAll(".logout-action");
  logoutBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      // Clear token and authentication cache
      sessionStorage.removeItem("auth_token");
      sessionStorage.removeItem("user_email");
      sessionStorage.removeItem("user_name");
      
      // Redirect back to login page
      window.location.href = "index.html";
    });
  });

  // --- LIVE TABLE SEARCH & FILTER ---
  const searchInput = document.getElementById("search-input");
  const statusFilter = document.getElementById("status-filter");
  const tableRows = document.querySelectorAll("#users-table-body tr");
  const showingCount = document.getElementById("showing-count");
  const totalCount = document.getElementById("total-count");

  function filterTable() {
    const query = searchInput ? searchInput.value.toLowerCase().trim() : "";
    const statusVal = statusFilter ? statusFilter.value.toLowerCase() : "all";
    let displayedCount = 0;

    tableRows.forEach(row => {
      const nameCol = row.querySelector(".user-cell-name")?.textContent.toLowerCase() || "";
      const emailCol = row.querySelector(".user-cell-email")?.textContent.toLowerCase() || "";
      const roleCol = row.querySelector(".role-cell")?.textContent.toLowerCase() || "";
      const statusBadge = row.querySelector(".badge")?.textContent.toLowerCase().trim() || "";

      // Search match: name, email, or role
      const matchesSearch = nameCol.includes(query) || emailCol.includes(query) || roleCol.includes(query);
      
      // Status match
      const matchesStatus = statusVal === "all" || statusBadge === statusVal;

      if (matchesSearch && matchesStatus) {
        row.style.display = "";
        displayedCount++;
      } else {
        row.style.display = "none";
      }
    });

    if (showingCount) {
      showingCount.textContent = displayedCount;
    }
  }

  // Trigger search on typing
  if (searchInput) {
    searchInput.addEventListener("input", filterTable);
  }

  // Trigger filter on dropdown change
  if (statusFilter) {
    statusFilter.addEventListener("change", filterTable);
  }

  // Initialize count labels
  if (totalCount && tableRows.length) {
    totalCount.textContent = tableRows.length;
  }
  if (showingCount && tableRows.length) {
    showingCount.textContent = tableRows.length;
  }
});
