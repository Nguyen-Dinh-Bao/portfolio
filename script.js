const body = document.body;
const progress = document.getElementById("pageProgress");
const navbar = document.getElementById("navbar");
function updatePageUI() {

  const scrollTop = window.scrollY;

  const height =
    document.documentElement.scrollHeight -
    window.innerHeight;

  const progressValue =
    height > 0
      ? Math.min(scrollTop / height, 1)
      : 0;

  progress.style.transform = `scaleX(${progressValue})`;

  navbar.classList.toggle(
    "scrolled",
    scrollTop > 10
  );

  if (body.classList.contains("dark")) {
    updateDarkBackground(progressValue);
  } else {
    updateLightBackground(progressValue);
  }
}

const root = document.documentElement;

function updateLightBackground(progressValue) {

  const l1x =
    50 +
    Math.sin(progressValue * Math.PI * 1.4) * 22;

  const l1y =
    34 +
    progressValue * 42;

  const l2x =
    -10 +
    progressValue * 52;

  const l2y =
    110 -
    progressValue * 68;

  const l3x =
    110 -
    progressValue * 58;

  const l3y =
    -10 +
    progressValue * 62;

  const l4x =
    48 +
    Math.sin(progressValue * Math.PI * 2) * 28;

  const l4y =
    112 -
    progressValue * 58;


  /* ==================================
     LIGHT — SHAPE
  ================================== */

  const l1w =
    82 +
    Math.sin(progressValue * Math.PI) * 18;

  const l1h =
    68 -
    progressValue * 18;

  const l2w =
    65 +
    progressValue * 18;

  const l2h =
    82 -
    progressValue * 20;

  const l3w =
    58 +
    progressValue * 20;

  const l3h =
    70 +
    Math.sin(progressValue * Math.PI) * 15;

  const l4w =
    85 -
    progressValue * 20;

  const l4h =
    48 +
    progressValue * 18;

  root.style.setProperty(
    "--l1-x",
    `${l1x}%`
  );

  root.style.setProperty(
    "--l1-y",
    `${l1y}%`
  );

  root.style.setProperty(
    "--l1-w",
    `${l1w}%`
  );

  root.style.setProperty(
    "--l1-h",
    `${l1h}%`
  );


  root.style.setProperty(
    "--l2-x",
    `${l2x}%`
  );

  root.style.setProperty(
    "--l2-y",
    `${l2y}%`
  );

  root.style.setProperty(
    "--l2-w",
    `${l2w}%`
  );

  root.style.setProperty(
    "--l2-h",
    `${l2h}%`
  );


  root.style.setProperty(
    "--l3-x",
    `${l3x}%`
  );

  root.style.setProperty(
    "--l3-y",
    `${l3y}%`
  );

  root.style.setProperty(
    "--l3-w",
    `${l3w}%`
  );

  root.style.setProperty(
    "--l3-h",
    `${l3h}%`
  );


  root.style.setProperty(
    "--l4-x",
    `${l4x}%`
  );

  root.style.setProperty(
    "--l4-y",
    `${l4y}%`
  );

  root.style.setProperty(
    "--l4-w",
    `${l4w}%`
  );

  root.style.setProperty(
    "--l4-h",
    `${l4h}%`
  );
}

function updateDarkBackground(progressValue) {

  const d1x =
    6 +
    Math.sin(progressValue * Math.PI * 1.5) * 30;

  const d1y =
    38 +
    progressValue * 42;

  const d2x =
    65 -
    progressValue * 58;

  const d2y =
    76 -
    progressValue * 38;

  const d3x =
    20 +
    progressValue * 58;

  const d3y =
    108 -
    progressValue * 70;

  const d4x =
    84 -
    progressValue * 62;

  const d4y =
    -5 +
    progressValue * 50;


  /* ==================================
     DARK — SHAPE
  ================================== */

  const d1w =
    65 +
    Math.sin(progressValue * Math.PI) * 18;

  const d1h =
    58 -
    progressValue * 12;

  const d2w =
    58 +
    progressValue * 20;

  const d2h =
    50 +
    Math.sin(progressValue * Math.PI) * 15;

  const d3w =
    70 -
    progressValue * 18;

  const d3h =
    42 +
    progressValue * 20;

  const d4w =
    78 +
    Math.sin(progressValue * Math.PI) * 16;

  const d4h =
    48 -
    progressValue * 12;
  root.style.setProperty(
    "--d1-x",
    `${d1x}%`
  );

  root.style.setProperty(
    "--d1-y",
    `${d1y}%`
  );

  root.style.setProperty(
    "--d1-w",
    `${d1w}%`
  );

  root.style.setProperty(
    "--d1-h",
    `${d1h}%`
  );


  root.style.setProperty(
    "--d2-x",
    `${d2x}%`
  );

  root.style.setProperty(
    "--d2-y",
    `${d2y}%`
  );

  root.style.setProperty(
    "--d2-w",
    `${d2w}%`
  );

  root.style.setProperty(
    "--d2-h",
    `${d2h}%`
  );


  root.style.setProperty(
    "--d3-x",
    `${d3x}%`
  );

  root.style.setProperty(
    "--d3-y",
    `${d3y}%`
  );

  root.style.setProperty(
    "--d3-w",
    `${d3w}%`
  );

  root.style.setProperty(
    "--d3-h",
    `${d3h}%`
  );


  root.style.setProperty(
    "--d4-x",
    `${d4x}%`
  );

  root.style.setProperty(
    "--d4-y",
    `${d4y}%`
  );

  root.style.setProperty(
    "--d4-w",
    `${d4w}%`
  );

  root.style.setProperty(
    "--d4-h",
    `${d4h}%`
  );
}

const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("bao-theme");

if (savedTheme === "dark") {
  body.classList.add("dark");
  themeToggle.checked = true;
}

themeToggle.addEventListener("change", () => {
  body.classList.toggle("dark", themeToggle.checked);
  localStorage.setItem("bao-theme", themeToggle.checked ? "dark" : "light");
});

const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

menuButton.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const sections = [...document.querySelectorAll("main section[id]")];
const navItems = [...document.querySelectorAll(".nav-link")];

let activeSection;
let pageFramePending = false;

function updateViewport() {
  pageFramePending = false;
  const position = window.scrollY + window.innerHeight * 0.25;
  let current = sections[0];
  for (const section of sections) {
    if (section.offsetTop <= position) current = section;
  }

  updatePageUI();
  if (!current || current === activeSection) return;
  activeSection = current;
  for (const item of navItems) {
    item.classList.toggle("active", item.hash === "#" + current.id);
  }
}

function scheduleViewportUpdate() {
  if (pageFramePending) return;
  pageFramePending = true;
  requestAnimationFrame(updateViewport);
}

window.addEventListener("scroll", scheduleViewportUpdate, { passive: true });
window.addEventListener("resize", scheduleViewportUpdate);
themeToggle.addEventListener("change", scheduleViewportUpdate);
updateViewport();

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(item => revealObserver.observe(item));

document.querySelectorAll(".settings-tab").forEach(button => {
  button.setAttribute("aria-pressed", String(button.classList.contains("active")));
  button.addEventListener("click", () => {
    if (button.hidden) return;
    document.querySelectorAll(".settings-tab").forEach(item => {
      item.classList.toggle("active", item === button);
      item.setAttribute("aria-pressed", String(item === button));
    });
    document.querySelectorAll(".settings-panel").forEach(panel => panel.classList.remove("active-panel"));

    const panel = document.getElementById(button.dataset.panel);
    if (panel.id === "dashboard") refreshDashboard();
    if (panel.id !== "account") {
      passwordSection.open = false;
      clearPasswords();
    }
    panel.classList.add("active-panel", "visible");

    panel.querySelectorAll(".reveal").forEach(item => {
      requestAnimationFrame(() => item.classList.add("visible"));
    });
  });
});

const feedbackInput = document.getElementById("feedbackInput");
const feedbackSend = document.getElementById("feedbackSend");
const feedbackCounter = document.getElementById("feedbackCounter");
const dashboardTab = document.getElementById("dashboardTab");
const ownerFeedbackList = document.getElementById("ownerFeedbackList");
const dashboardJourneyCount =
  document.getElementById(
    "dashboardJourneyCount"
  );
  const dashboardLikeCount =
  document.getElementById(
    "dashboardLikeCount"
  );
const dashboardCommentCount =
  document.getElementById(
    "dashboardCommentCount"
  );

const dashboardFeedbackCount =
  document.getElementById(
    "dashboardFeedbackCount"
  );

async function loadDashboardStats(request) {

  if (
    currentUserRole !== "user" &&
    currentUserRole !== "owner"
  ) {
    return;
  }

  const session = await getSession();

  if (!session) {
    return;
  }

  const userId = session.user.id;
  const isOwner = currentUserRole === "owner";

  function countRows(table) {
    const query = supabaseClient.from(table).select("id", { count: "exact", head: true });
    return isOwner ? query : query.eq("user_id", userId);
  }

  const results = await Promise.all([
    isOwner ? countRows("journey_images") : null,
    countRows("journey_likes"),
    countRows("journey_comments"),
    countRows("feedback")
  ]);

  if (request !== dashboardRequest) return;
  const failed = results.find(result => result?.error);
  if (failed) {
    console.error("Dashboard Stats error:", failed.error);
    showAuthToast(isOwner ? "Không thể tải thống kê Dashboard." : "Không thể tải thống kê cá nhân.", "error");
    return;
  }

  const counters = [dashboardJourneyCount, dashboardLikeCount, dashboardCommentCount, dashboardFeedbackCount];
  counters.forEach((counter, index) => {
    if (counter) counter.textContent = results[index] ? results[index].count ?? 0 : "—";
  });
}
function updateFeedback() {
  const length = feedbackInput.value.trim().length;
  feedbackCounter.textContent = `${length} / 5 ký tự tối thiểu`;
  feedbackSend.disabled = length < 5;
}

feedbackInput.addEventListener("input", updateFeedback);

feedbackSend.addEventListener("click", async () => {
  if (currentUserRole !== "user" && currentUserRole !== "owner") {
    showToast("Bạn cần đăng nhập để gửi Feedback.");
    return;
  }

  const session = await getSession();

  if (!session) {
    showAuthToast("Hãy đăng nhập trước khi gửi Feedback.", "error");
    return;
  }

  const message = feedbackInput.value.trim();

  if (message.length < 5) {
    showToast("Feedback quá ngắn.");
    return;
  }

  const { error } = await supabaseClient
    .from("feedback")
    .insert({
      user_id: session.user.id,
      message: message
    });

  if (error) {
    console.error(error);
    showAuthToast("Không thể gửi Feedback.", "error");
    return;
  }

  feedbackInput.value = "";

  showToast("Cảm ơn bạn đã gửi Feedback!");
});

const changeAvatar = document.getElementById("changeAvatar");
const avatarInput = document.getElementById("avatarInput");
const changePortfolioAvatar =
    document.getElementById("changePortfolioAvatar");

const portfolioAvatarInput =
    document.getElementById("portfolioAvatarInput");

const profileAvatar =
    document.getElementById("profileAvatar");
const heroName = document.getElementById("heroName");
const heroSubtitle = document.getElementById("heroSubtitle");
const facebookLink = document.getElementById("facebookLink");
const instagramLink = document.getElementById("instagramLink");
const linkedinLink = document.getElementById("linkedinLink");
const snapchatLink = document.getElementById("snapchatLink");
const tiktokLink = document.getElementById("tiktokLink");
const accountAvatar = document.getElementById("accountAvatar");

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}
function showAuthToast(message, type) {
    showToast(message);
}


/* Version 2.1 — online Account/Profile */
const SUPABASE_URL = "https://fwskrzmivcwauleualio.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_mQpBQfiOkIJNjy4qeqBX4w_7xmnJPhO";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

const accountUsername = document.getElementById("accountUsername");
const accountPassword = document.getElementById("accountPassword");
const accountEmail = document.getElementById("accountEmail");
const accountBio = document.getElementById("accountBio");
const accountNamePreview = document.getElementById("accountNamePreview");
const accountStatusText = document.getElementById("accountStatusText");
const saveAccount = document.getElementById("saveAccount");
const resetAccount = document.getElementById("resetAccount");
const passwordToggle = document.getElementById("passwordToggle");
const signOutButton = document.getElementById("signOutButton");

async function getSession() {
  const { data } = await supabaseClient.auth.getSession();
  return data.session;
}
async function getCurrentProfile(session) {
  session ??= await getSession();
  if (!session?.user) return null;

  const { data, error } = await supabaseClient
    .from("profiles")
    .select("id,username,email,bio,avatar_url,role")
    .eq("id", session.user.id)
    .maybeSingle();

  if (error) {
    console.error(error);
    return null;
  }

  return data;
}
async function updatePortfolio(fields) {

    const { error } = await supabaseClient
        .from("portfolio")
        .update(fields)
        .eq("id", 1);

    if (error) {
        console.error("Update Portfolio:", error);
        return false;
    }

    return true;
}
/* ---------- Portfolio Avatar Upload ---------- */

changePortfolioAvatar?.addEventListener("click", () => {

    if (currentUserRole !== "owner") {
        showAuthToast(
            "Chỉ Owner mới có thể thay đổi ảnh Portfolio.",
            "error"
        );
        return;
    }

    portfolioAvatarInput?.click();
});

portfolioAvatarInput?.addEventListener("change", async () => {

    const file = portfolioAvatarInput.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        showAuthToast("Vui lòng chọn một file ảnh.", "error");
        return;
    }

    if (file.size > 2 * 1024 * 1024) {
        showAuthToast("Ảnh phải nhỏ hơn 2 MB.", "error");
        return;
    }

    const ext = file.name.split(".").pop().toLowerCase();

    const path = `profile.${ext}`;

    const { error: uploadError } =
        await supabaseClient.storage
            .from("Portfolio")
            .upload(path, file, {
                upsert: true,
                contentType: file.type,
                cacheControl: "3600"
            });

    if (uploadError) {

        console.error(uploadError);

        showAuthToast(uploadError.message, "error");

        return;

    }

    const { data } =
        supabaseClient.storage
            .from("Portfolio")
            .getPublicUrl(path);

    const imageUrl =
        data.publicUrl + "?t=" + Date.now();

    const saved = await updatePortfolio({
    profile_image: imageUrl
});

    if (!saved) {

        showAuthToast("Không thể lưu Portfolio Avatar.", "error");

        return;

    }

    const portfolio = await loadPortfolio();

    profileAvatar.src =
    portfolio.profile_image || "assets/profile.jpg";

    portfolioAvatarInput.value = "";

    showAuthToast("Đã cập nhật Portfolio Avatar.", "success");

});
async function loadPortfolio() {
  const { data, error } = await supabaseClient
    .from("portfolio")
    .select("*")
    .eq("id", 1)
    .single();

  if (error) {
    console.error("Portfolio load error:", error);
    return null;
  }

  return data;
}

let currentUserRole = "visitor";

function applyRoleUI(role) {
  currentUserRole = role || "visitor";

  const isOwner = currentUserRole === "owner";
  const isUser = currentUserRole === "user";
  dashboardTab.hidden = !isUser && !isOwner;
  document.getElementById("dashboardScope").textContent = isOwner ? "OWNER / 03" : "MY ACTIVITY / 03";
  document.getElementById("journeyStat").hidden = !isOwner;
  if (feedbackSend) {
    feedbackSend.disabled = !isUser && !isOwner;
  }

  document.querySelectorAll(".edit-info").forEach(button => {
    button.hidden = !isOwner;
  });

  if (addInfoCard) {
    addInfoCard.hidden = !isOwner;
  }
}
async function getCurrentRole() {
    const profile = await getCurrentProfile();
    if (!profile) return "visitor";
    return profile.role || "user";
}

async function isOwner() {
    return (await getCurrentRole()) === "owner";
}

async function isUser() {
    return (await getCurrentRole()) === "user";
}

async function isVisitor() {
    return (await getCurrentRole()) === "visitor";
}


const accountEditor = document.getElementById("accountEditor");
const accountGuest = document.getElementById("accountGuest");
const accountSession = document.getElementById("accountSession");
const accountSignIn = document.getElementById("accountSignIn");
const retryProfile = document.getElementById("retryProfile");
const profileForm = document.getElementById("profileForm");
const profileMessage = document.getElementById("profileMessage");
const passwordForm = document.getElementById("passwordForm");
const passwordSection = document.getElementById("passwordSection");
const passwordMessage = document.getElementById("passwordMessage");
const savePassword = document.getElementById("savePassword");
const currentPassword = document.getElementById("currentPassword");
const confirmPassword = document.getElementById("confirmPassword");
let savedProfile = null;
let profileRequest = 0;
let dashboardRequest = 0;
let busy = false;

function refreshDashboard() {
  if (!savedProfile) return;
  const request = ++dashboardRequest;
  ownerFeedbackList.textContent = "Đang tải góp ý…";
  for (const count of document.querySelectorAll(".dashboard-stat-number")) {
    count.textContent = "—";
  }
  loadDashboardStats(request);
  renderOwnerFeedback(request);
}

function clearDashboard() {
  dashboardRequest++;
  ownerFeedbackList.replaceChildren();
  for (const count of document.querySelectorAll(".dashboard-stat-number")) {
    count.textContent = "—";
  }
  if (dashboardTab.classList.contains("active")) {
    document.querySelector('.settings-tab[data-panel="account"]').click();
  }
}

function showAvatar(image, initial, profile) {
  initial.textContent = profile?.username?.charAt(0).toUpperCase() || "K";
  image.hidden = true;
  initial.hidden = false;
  image.onload = () => {
    image.hidden = false;
    initial.hidden = true;
  };
  image.onerror = () => {
    image.hidden = true;
    initial.hidden = false;
  };
  if (profile?.avatar_url) image.src = profile.avatar_url;
  else image.removeAttribute("src");
}

function updateAvatars() {
  showAvatar(accountAvatar, document.getElementById("accountInitial"), savedProfile);
  showAvatar(navAvatar, document.getElementById("navInitial"), savedProfile);
}

function hasProfileDraft() {
  return savedProfile && (accountUsername.value !== savedProfile.username ||
    accountBio.value !== (savedProfile.bio || ""));
}

function updateProfileControls() {
  saveAccount.disabled = resetAccount.disabled = busy || !hasProfileDraft();
  document.getElementById("bioCount").textContent = accountBio.value.length + " / 300";
}

function resetProfile() {
  accountUsername.value = savedProfile?.username || "";
  accountBio.value = savedProfile?.bio || "";
  profileMessage.textContent = "";
  updateProfileControls();
}

function clearPasswords() {
  passwordForm.reset();
  for (const field of [currentPassword, accountPassword, confirmPassword]) {
    field.type = "password";
    field.value = "";
  }
}

function renderAccount(profile, session) {
  const changedUser = savedProfile?.id !== profile?.id;
  const hasDraft = hasProfileDraft();
  if (changedUser || !profile || savedProfile?.role !== profile.role) clearDashboard();
  savedProfile = profile;
  if (changedUser || !profile) {
    passwordSection.open = false;
    clearPasswords();
    passwordMessage.textContent = "";
  }
  if (!hasDraft || changedUser || !profile) resetProfile();
  const role = profile ? profile.role || "user" : "visitor";
  body.dataset.role = role;
  applyRoleUI(role);
  authButton.hidden = !!session;
  userAvatarButton.hidden = !session;
  changePortfolioAvatar.hidden = role !== "owner";
  accountGuest.hidden = !!profile;
  accountEditor.hidden = !profile;
  accountSession.hidden = !session;
  accountSignIn.hidden = !!session;
  retryProfile.hidden = !session || !!profile;
  document.getElementById("guestMessage").textContent = session
    ? "Chưa tải được hồ sơ. Vui lòng thử lại."
    : "Đăng nhập để chỉnh sửa hồ sơ và xem hoạt động của bạn.";
  accountNamePreview.textContent = profile?.username || "";
  accountEmail.value = session?.user.email || profile?.email || "";
  document.getElementById("passwordIdentity").value = accountEmail.value;
  accountStatusText.textContent = session ? (role === "owner" ? "Chủ website" : "Đã đăng nhập") : "";
  updateAvatars();
  updateProfileControls();
}

async function refreshAccountUI() {
  const request = ++profileRequest;
  const session = await getSession();
  if (request !== profileRequest) return;
  if (!session) return renderAccount(null, null);
  if (savedProfile && savedProfile.id !== session.user.id) renderAccount(null, session);
  const profile = await getCurrentProfile(session);
  if (request === profileRequest && !profile && savedProfile?.id === session.user.id) {
    profileMessage.textContent = "Chưa thể đồng bộ hồ sơ. Vui lòng thử lại sau.";
    return;
  }
  if (request === profileRequest) renderAccount(profile, session);
}

async function loadOwnerFeedback() {

  if (
    currentUserRole !== "user" &&
    currentUserRole !== "owner"
  ) {
    return [];
  }

  const session = await getSession();

  if (!session) {
    return [];
  }

  const isOwner =
    currentUserRole === "owner";

  let query = supabaseClient
    .from("feedback")
    .select(
      "id, user_id, message, created_at"
    )
    .order(
      "created_at",
      { ascending: false }
    );

  if (!isOwner) {
    query = query
      .eq("user_id", session.user.id)
      .limit(5);
  }

  const {
    data,
    error
  } = await query;

  if (error) {
    console.error(
      "Feedback load error:",
      error
    );

    return null;
  }

  const feedbacks = data || [];

  if (!feedbacks.length) {
    return [];
  }

  const userIds = [
    ...new Set(
      feedbacks
        .map(item => item.user_id)
        .filter(Boolean)
    )
  ];

  if (!userIds.length) {
    return feedbacks;
  }

  const {
    data: profiles,
    error: profileError
  } = await supabaseClient
    .from("profiles")
    .select(
      "id, username, email, avatar_url"
    )
    .in("id", userIds);

  if (profileError) {
    console.error(
      "Feedback profile error:",
      profileError
    );

    return feedbacks;
  }

  const profileMap =
    new Map(
      (profiles || []).map(profile => [
        profile.id,
        profile
      ])
    );

  return feedbacks.map(item => ({
    ...item,
    profile:
      profileMap.get(item.user_id) || null
  }));
}
async function renderOwnerFeedback(request) {
  if (!ownerFeedbackList) return;

  const feedbacks = await loadOwnerFeedback();
  if (request !== dashboardRequest) return;

if (feedbacks === null) {
  ownerFeedbackList.innerHTML = `
    <div class="dashboard-empty-state dashboard-error-state">
      <strong>Không thể tải Feedback.</strong>
      <span>Vui lòng thử lại sau.</span>
    </div>
  `;
  return;
}

if (feedbacks.length === 0) {
  ownerFeedbackList.innerHTML = `
    <div class="dashboard-empty-state">
      <strong>Chưa có Feedback nào.</strong>
      <span>${currentUserRole === "owner" ? "Góp ý của người dùng sẽ xuất hiện ở đây." : "Góp ý bạn gửi sẽ xuất hiện ở đây."}</span>
    </div>
  `;
  return;
}

  ownerFeedbackList.innerHTML =
  feedbacks.map(item => {

    const profile =
      item.profile || {};

    const username =
      profile.username || "Unknown user";

    const email =
      profile.email || "No email";

    return `
      <article class="feedback-box">

<div class="feedback-user">

  <img
    class="dashboard-feedback-avatar"
    src="${escapeHTML(
      profile.avatar_url ||
      "assets/profile.jpg"
    )}"
    alt="${escapeHTML(username)} avatar"
    loading="lazy"
    onerror="this.onerror=null;this.src='assets/profile.jpg';"
  >

  <div class="feedback-user-info">

    <strong>
      ${escapeHTML(username)}
    </strong>

    <small>
      ${escapeHTML(email)}
    </small>

  </div>

</div>

        <p>
          ${escapeHTML(item.message)}
        </p>

        <small>
          ${new Date(
            item.created_at
          ).toLocaleString("vi-VN")}
        </small>

      </article>
    `;

  }).join("");
}
function validateAccountInput(
  username,
  bio,
  password
) {

  if (!username) {
    return "Username không được để trống.";
  }

  if (!/^[A-Za-z0-9_.-]{3,30}$/.test(username)) {
    return "Username chỉ được gồm chữ, số, dấu _, dấu . hoặc dấu - và dài 3–30 ký tự.";
  }

  if (bio.length > 300) {
    return "Bio không được vượt quá 300 ký tự.";
  }

  if (password && password.trim().length < 6) {
    return "Password phải có ít nhất 6 ký tự.";
  }

  return null;
}


function setAccountBusy(value) {
  busy = value;
  for (const control of [accountUsername, accountBio, changeAvatar, signOutButton, savePassword,
    accountPassword, currentPassword, confirmPassword, passwordToggle, retryProfile]) {
    control.disabled = value;
  }
  updateProfileControls();
}

async function runAccountAction(message, pending, action) {
  if (busy || !savedProfile) return;
  const profile = savedProfile;
  setAccountBusy(true);
  message.textContent = pending;
  try {
    const session = await getSession();
    if (session?.user.id !== profile.id) {
      await refreshAccountUI();
      return;
    }
    const result = await action(profile);
    if (savedProfile?.id === profile.id) message.textContent = result;
  } catch {
    if (savedProfile?.id === profile.id) message.textContent = "Không thể kết nối. Vui lòng thử lại.";
  } finally {
    setAccountBusy(false);
  }
}

accountSignIn.addEventListener("click", () => authButton.click());
retryProfile.addEventListener("click", refreshAccountUI);
resetAccount.addEventListener("click", resetProfile);
profileForm.addEventListener("input", () => {
  profileMessage.textContent = "";
  updateProfileControls();
});

profileForm.addEventListener("submit", event => {
  event.preventDefault();
  if (saveAccount.disabled) return;
  const username = accountUsername.value.trim();
  const bio = accountBio.value.trim();
  const invalid = validateAccountInput(username, bio, "");
  if (invalid) {
    profileMessage.textContent = invalid;
    return;
  }
  runAccountAction(profileMessage, "Đang lưu hồ sơ…", async profile => {
    const { data, error } = await supabaseClient.from("profiles")
      .update({ username, bio }).eq("id", profile.id).select("username,bio").single();
    if (error?.code === "23505") return "Tên đăng nhập đã được sử dụng.";
    if (error || !data) return "Chưa lưu được hồ sơ. Vui lòng thử lại.";
    if (savedProfile?.id !== profile.id) return;
    profileRequest++;
    savedProfile = { ...savedProfile, ...data };
    accountNamePreview.textContent = data.username;
    updateAvatars();
    resetProfile();
    return "Đã lưu hồ sơ.";
  });
});

passwordToggle.addEventListener("change", () => {
  for (const field of [currentPassword, accountPassword, confirmPassword]) {
    field.type = passwordToggle.checked ? "text" : "password";
  }
});
passwordSection.addEventListener("toggle", () => {
  if (!passwordSection.open) clearPasswords();
  else passwordMessage.textContent = "";
});
passwordForm.addEventListener("submit", event => {
  event.preventDefault();
  const current = currentPassword.value;
  const password = accountPassword.value;
  if (!current || password.trim().length < 6) {
    passwordMessage.textContent = "Nhập mật khẩu hiện tại và mật khẩu mới có ít nhất 6 ký tự.";
    return;
  }
  if (password === current || password !== confirmPassword.value) {
    passwordMessage.textContent = password === current
      ? "Mật khẩu mới phải khác mật khẩu hiện tại."
      : "Mật khẩu nhập lại chưa khớp.";
    return;
  }
  runAccountAction(passwordMessage, "Đang cập nhật mật khẩu…", async () => {
    const { error } = await supabaseClient.auth.updateUser({ current_password: current, password });
    if (error) {
      if (error.code === "weak_password") return "Hãy chọn mật khẩu mạnh hơn.";
      if (error.status === 429) return "Bạn đã thử quá nhiều lần. Vui lòng thử lại sau.";
      return "Chưa đổi được mật khẩu. Kiểm tra mật khẩu hiện tại hoặc đăng nhập lại.";
    }
    clearPasswords();
    passwordSection.open = false;
    return "Đã đổi mật khẩu.";
  });
});

changeAvatar.addEventListener("click", () => avatarInput.click());
avatarInput.addEventListener("change", () => {
  const file = avatarInput.files[0];
  avatarInput.value = "";
  if (!file) return;
  if (!file.type.startsWith("image/") || file.size > 2 * 1024 * 1024) {
    profileMessage.textContent = "Vui lòng chọn ảnh có dung lượng tối đa 2 MB.";
    return;
  }
  runAccountAction(profileMessage, "Đang tải ảnh…", async profile => {
    const preview = new Image();
    preview.src = URL.createObjectURL(file);
    try {
      await preview.decode();
    } catch {
      return "Không thể đọc ảnh. Hãy chọn ảnh khác.";
    } finally {
      URL.revokeObjectURL(preview.src);
    }
    const storage = supabaseClient.storage.from("Avatars");
    const ext = file.name.split(".").pop().toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 8);
    const path = profile.id + "/avatar-" + crypto.randomUUID() + "." + (ext || "img");
    const upload = await storage.upload(path, file, { contentType: file.type });
    if (upload.error) return "Chưa tải được ảnh lên. Vui lòng thử lại.";
    const avatarUrl = storage.getPublicUrl(path).data.publicUrl;
    const { data, error } = await supabaseClient.from("profiles")
      .update({ avatar_url: avatarUrl }).eq("id", profile.id).select("avatar_url").single();
    if (error || !data) {
      if (error?.code) await storage.remove([path]);
      return "Chưa lưu được ảnh đại diện. Vui lòng tải lại hồ sơ.";
    }
    if (savedProfile?.id !== profile.id) return;
    profileRequest++;
    savedProfile = { ...savedProfile, avatar_url: data.avatar_url };
    updateAvatars();
    const prefix = storage.getPublicUrl(profile.id + "/").data.publicUrl;
    const oldFile = profile.avatar_url?.startsWith(prefix) ? profile.avatar_url.slice(prefix.length) : "";
    if (/^avatar-[a-f0-9-]+\.[a-z0-9]+$/.test(oldFile)) {
      await storage.remove([profile.id + "/" + oldFile]);
    }
    return "Đã cập nhật ảnh đại diện.";
  });
});

signOutButton.addEventListener("click", async () => {
  if (busy) return;
  setAccountBusy(true);
  try {
    const { error } = await supabaseClient.auth.signOut();
    if (error) throw error;
    profileRequest++;
    renderAccount(null, null);
    goHome();
    showAuthToast("Bạn đã đăng xuất.", "success");
  } catch {
    showAuthToast("Đăng xuất thất bại. Vui lòng thử lại.", "error");
  } finally {
    setAccountBusy(false);
  }
});
/* Version 1.3 — editable About Me cards */


const infoModal = document.getElementById("infoModal");
const closeInfoModal = document.getElementById("closeInfoModal");
const cancelInfoEdit = document.getElementById("cancelInfoEdit");
const saveInfoEdit = document.getElementById("saveInfoEdit");
const deleteInfoCard = document.getElementById("deleteInfoCard");
const infoTitleInput = document.getElementById("infoTitleInput");
const infoTextInput = document.getElementById("infoTextInput");
const heroNameInput =
    document.getElementById("heroNameInput");

const heroSubtitleInput =
    document.getElementById("heroSubtitleInput");
    const portfolioHeroTab =
    document.getElementById("portfolioHeroTab");

const portfolioAboutTab =
    document.getElementById("portfolioAboutTab");

const portfolioContactTab =
    document.getElementById("portfolioContactTab");
    const heroFields =
    document.getElementById("heroFields");

const infoTitleField =
    infoTitleInput.closest(".modal-field");

const infoTextField =
    infoTextInput.closest(".modal-field");
const addInfoCard = document.getElementById("addInfoCard");
const editPortfolioButton =
    document.getElementById("editPortfolioButton");
    const portfolioCMSModal =
  document.getElementById("portfolioCMSModal");

const closePortfolioCMS =
  document.getElementById("closePortfolioCMS");

const cancelPortfolioCMS =
  document.getElementById("cancelPortfolioCMS");

const savePortfolioCMS =
  document.getElementById("savePortfolioCMS");
  savePortfolioCMS?.addEventListener("click", async () => {

    const contactUrls = [
  cmsFacebook.value.trim(),
  cmsInstagram.value.trim(),
  cmsLinkedin.value.trim(),
  cmsSnapchat.value.trim(),
  cmsTiktok.value.trim()
];

for (const url of contactUrls) {
  if (url && !/^https?:\/\/.+/i.test(url)) {
    showAuthToast(
      "Contact link phải bắt đầu bằng http:// hoặc https://.",
      "error"
    );
    return;
  }
}
const fields = {
  hero_name: cmsHeroName.value.trim(),
  hero_subtitle: cmsHeroSubtitle.value.trim(),

  education_title: cmsEducationTitle.value.trim(),
  education_text: cmsEducationText.value.trim(),

  profile_title: cmsProfileTitle.value.trim(),
  profile_text: cmsProfileText.value.trim(),

  more_title: cmsMoreTitle.value.trim(),
  more_text: cmsMoreText.value.trim(),

  facebook: cmsFacebook.value.trim(),
  instagram: cmsInstagram.value.trim(),
  linkedin: cmsLinkedin.value.trim(),
  snapchat: cmsSnapchat.value.trim(),
  tiktok: cmsTiktok.value.trim(),
  email: cmsEmail.value.trim()
};

  if (!fields.hero_name || !fields.hero_subtitle) {
    showAuthToast(
      "Hero Name và Hero Subtitle không được để trống.",
      "error"
    );
    return;
  }

  const ok = await updatePortfolio(fields);

  if (!ok) {
    showAuthToast(
      "Không thể lưu Portfolio.",
      "error"
    );
    return;
  }

  await renderInfoCards();

  closePortfolioCMSModal();

  showAuthToast(
    "Đã lưu Portfolio thành công.",
    "success"
  );

});
const portfolioHeroPanel =
  document.getElementById("portfolioHeroPanel");

const portfolioAboutPanel =
  document.getElementById("portfolioAboutPanel");

const portfolioContactPanel =
  document.getElementById("portfolioContactPanel");
const cmsHeroName =
  document.getElementById("cmsHeroName");

const cmsHeroSubtitle =
  document.getElementById("cmsHeroSubtitle");

const cmsEducationTitle =
  document.getElementById("cmsEducationTitle");

const cmsEducationText =
  document.getElementById("cmsEducationText");

const cmsProfileTitle =
  document.getElementById("cmsProfileTitle");

const cmsProfileText =
  document.getElementById("cmsProfileText");

const cmsMoreTitle =
  document.getElementById("cmsMoreTitle");

const cmsMoreText =
  document.getElementById("cmsMoreText");

const cmsFacebook =
  document.getElementById("cmsFacebook");

const cmsInstagram =
  document.getElementById("cmsInstagram");

const cmsLinkedin =
  document.getElementById("cmsLinkedin");

const cmsSnapchat =
  document.getElementById("cmsSnapchat");

const cmsTiktok =
  document.getElementById("cmsTiktok");

const cmsEmail =
  document.getElementById("cmsEmail");
async function openPortfolioCMS() {

  if (!(await isOwner())) {
    showAuthToast(
      "Chỉ Owner mới được chỉnh Portfolio.",
      "error"
    );
    return;
  }

  const loaded = await loadPortfolioCMS();

  if (!loaded) return;

  portfolioCMSModal.classList.add("open");
  portfolioCMSModal.setAttribute(
    "aria-hidden",
    "false"
  );

}


async function loadPortfolioCMS() {

  const portfolio = await loadPortfolio();

  if (!portfolio) {
    showAuthToast(
      "Không thể tải dữ liệu Portfolio.",
      "error"
    );
    return false;
  }

  cmsHeroName.value =
    portfolio.hero_name || "";

  cmsHeroSubtitle.value =
    portfolio.hero_subtitle || "";

  cmsEducationTitle.value =
    portfolio.education_title || "";

  cmsEducationText.value =
    portfolio.education_text || "";

  cmsProfileTitle.value =
    portfolio.profile_title || "";

  cmsProfileText.value =
    portfolio.profile_text || "";

  cmsMoreTitle.value =
    portfolio.more_title || "";

  cmsMoreText.value =
    portfolio.more_text || "";
    
  cmsFacebook.value =
  portfolio.facebook || "";

cmsInstagram.value =
  portfolio.instagram || "";

cmsLinkedin.value =
  portfolio.linkedin || "";

cmsSnapchat.value =
  portfolio.snapchat || "";

cmsTiktok.value =
  portfolio.tiktok || "";

cmsEmail.value =
  portfolio.email || "";

  return true;
}


function switchPortfolioCMSTab(tab) {

  portfolioHeroTab.classList.remove("active");
  portfolioAboutTab.classList.remove("active");
  portfolioContactTab.classList.remove("active");

  if (tab === "hero") {

    portfolioHeroTab.classList.add("active");
    portfolioHeroPanel.classList.add("active");

  }

  if (tab === "about") {

    portfolioAboutTab.classList.add("active");
    portfolioAboutPanel.classList.add("active");

  }

  if (tab === "contact") {

    portfolioContactTab.classList.add("active");
    portfolioContactPanel.classList.add("active");

  }

}

function closePortfolioCMSModal() {

  portfolioCMSModal.classList.remove("open");

  portfolioCMSModal.setAttribute(
    "aria-hidden",
    "true"
  );

}


closePortfolioCMS?.addEventListener(
  "click",
  closePortfolioCMSModal
);

cancelPortfolioCMS?.addEventListener(
  "click",
  closePortfolioCMSModal
);


portfolioCMSModal?.addEventListener(
  "click",
  event => {

    if (event.target === portfolioCMSModal) {
      closePortfolioCMSModal();
    }

  }
);


editPortfolioButton?.addEventListener(
  "click",
  openPortfolioCMS
);
let editingCardId = null;

async function renderInfoCards() {
  const grid = document.querySelector(".about-grid");
  const portfolio = await loadPortfolio();

if (!portfolio) {
    showToast("Không thể tải Portfolio.");
    return;
}

if (portfolio.profile_image) {
    profileAvatar.src = portfolio.profile_image;
}
heroName.textContent =
    portfolio.hero_name || "Nguyen Dinh Bao";

heroSubtitle.textContent =
    portfolio.hero_subtitle || "Student · Learner · Creator";
facebookLink.href =
    portfolio.facebook || "#";

instagramLink.href =
    portfolio.instagram || "#";

linkedinLink.href =
    portfolio.linkedin || "#";

snapchatLink.href =
    portfolio.snapchat || "#";

tiktokLink.href =
    portfolio.tiktok || "#";
  const infoCards = [
    {
        id: "education",
        label: "EDUCATION",
        title: portfolio.education_title,
        text: portfolio.education_text
    },
    {
        id: "profile",
        label: "PROFILE",
        title: portfolio.profile_title,
        text: portfolio.profile_text
    },
    {
        id: "more",
        label: "MORE",
        title: portfolio.more_title,
        text: portfolio.more_text
    }
];

const cards = document.createDocumentFragment();
infoCards.forEach((card, index) => {
    const article = document.createElement("article");
    article.className = "info-card editable-info-card";
    article.dataset.cardId = card.id;

    article.innerHTML = `
  <div class="card-top">
    <span>${String(index + 1).padStart(2, "0")}</span>
    <span>${escapeHTML(card.label)}</span>
  </div>

  <h2 class="info-title">${escapeHTML(card.title)}</h2>

  <p class="info-text">${escapeHTML(card.text)}</p>
`;

    cards.appendChild(article);
});
grid.replaceChildren(cards);
}

function escapeHTML(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

async function openInfoEditor(id) {
  if (!(await isOwner())) {
    showAuthToast("Chỉ Owner mới được chỉnh About Me.", "error");
    return;
  }

  editingCardId = id;

  const portfolio = await loadPortfolio();
  heroNameInput.value = portfolio.hero_name || "";

    heroSubtitleInput.value =
    portfolio.hero_subtitle || "";

  if (!portfolio) {
    showAuthToast("Không thể tải dữ liệu Portfolio.", "error");
    return;
  }

  let title = "";
  let text = "";

  switch (id) {
    case "education":
      title = portfolio.education_title;
      text = portfolio.education_text;
      break;

    case "profile":
      title = portfolio.profile_title;
      text = portfolio.profile_text;
      break;

    case "more":
      title = portfolio.more_title;
      text = portfolio.more_text;
      break;

    default:
      return;
  }

  infoTitleInput.value = title;
  infoTextInput.value = text;

  // Không còn chức năng Delete
  deleteInfoCard.style.display = "none";

  infoModal.classList.add("open");
  infoModal.setAttribute("aria-hidden", "false");

  setTimeout(() => infoTitleInput.focus(), 50);
}

function closeEditor() {
  infoModal.classList.remove("open");
  infoModal.setAttribute("aria-hidden", "true");
  editingCardId = null;
}

closeInfoModal.addEventListener("click", closeEditor);
cancelInfoEdit.addEventListener("click", closeEditor);

infoModal.addEventListener("click", event => {
  if (event.target === infoModal) closeEditor();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && infoModal.classList.contains("open")) {
    closeEditor();
  }
});

saveInfoEdit.addEventListener("click", async () => {
  const title = infoTitleInput.value.trim();
  const text = infoTextInput.value.trim();

  if (title.length < 2 || text.length < 5) {
    showToast("Tiêu đề và nội dung chưa đủ dài.");
    return;
  }

let fields = {

    hero_name: heroNameInput.value.trim(),

    hero_subtitle: heroSubtitleInput.value.trim()

};

switch (editingCardId) {

    case "education":
        fields.education_title = title;
        fields.education_text = text;
        break;

    case "profile":
        fields.profile_title = title;
        fields.profile_text = text;
        break;

    case "more":
        fields.more_title = title;
        fields.more_text = text;
        break;
}

const ok = await updatePortfolio(fields);

if (!ok) {
    showToast("Không thể lưu dữ liệu.");
    return;
}
  await renderInfoCards();
  closeEditor();
  showToast("Đã lưu thông tin About Me.");
});

renderInfoCards();

/* Version 2.1 — online Sign In / Sign Up */
const authModal=document.getElementById("authModal");
const authButton=document.getElementById("authButton");
const userAvatarButton=document.getElementById("userAvatarButton");
const navAvatar=document.getElementById("navAvatar");
const closeAuthModal=document.getElementById("closeAuthModal");
const signInTab=document.getElementById("signInTab");
const signUpTab=document.getElementById("signUpTab");
const authTitle=document.getElementById("authTitle");
const authForm=document.getElementById("authForm");
const authIdentity=document.getElementById("authIdentity");
const authPassword=document.getElementById("authPassword");
const authEmail = document.getElementById("authEmail");
const authConfirmPassword = document.getElementById("authConfirmPassword");
const signupOnlyFields = document.querySelectorAll(".auth-signup-only");
const authPasswordToggle=document.getElementById("authPasswordToggle");
const authSubmit=document.getElementById("authSubmit");
const authIdentityLabel=document.getElementById("authIdentityLabel");
const authHint=document.getElementById("authHint");
const authGate = document.getElementById("authGate");
const authTabs = document.getElementById("authTabs");
const challenge = document.getElementById("accountChallenge");
const gateStatus = document.getElementById("gateStatus");
const retryChallenge = document.getElementById("retryChallenge");
let authMode = "signin";
let generation = 0;
let widgetId;
let verifiedUntil = 0;
let submitting = false;

function setAuthMode(mode) {
  authMode = mode;
  const signup = mode === "signup";
  authForm.reset();
  signupOnlyFields.forEach(field => {
    field.hidden = !signup;
    field.querySelector("input").disabled = !signup;
  });
  signInTab.classList.toggle("active", !signup);
  signUpTab.classList.toggle("active", signup);
  authTitle.textContent = signup ? "Sign Up" : "Sign In";
  authIdentityLabel.textContent = signup ? "Tên đăng nhập" : "Tên đăng nhập hoặc email";
  authIdentity.placeholder = authIdentityLabel.textContent;
  authPassword.type = "password";
  authPassword.autocomplete = signup ? "new-password" : "current-password";
  authPasswordToggle.textContent = "◉";
  authSubmit.textContent = signup ? "Đăng ký ↗" : "Đăng nhập ↗";
  authHint.classList.remove("error");
  authHint.textContent = signup
    ? "Tên đăng nhập từ 3–30 ký tự. Bạn sẽ nhận email xác nhận sau khi đăng ký."
    : "Nhập tên đăng nhập hoặc email đã đăng ký.";
  authIdentity.focus();
}

function clearChallenge() {
  generation++;
  verifiedUntil = 0;
  if (widgetId != null) window.turnstile?.remove(widgetId);
  widgetId = undefined;
  challenge.replaceChildren();
}

function beginChallenge() {
  clearChallenge();
  const attempt = generation;
  authTitle.textContent = "Xác minh";
  authForm.reset();
  authForm.hidden = authTabs.hidden = true;
  authGate.hidden = false;
  retryChallenge.hidden = true;
  gateStatus.textContent = "Vui lòng hoàn thành xác minh Cloudflare để tiếp tục.";

  function fail(message) {
    if (generation !== attempt) return;
    clearChallenge();
    gateStatus.textContent = message;
    retryChallenge.hidden = false;
  }

  async function verify(token) {
    if (generation !== attempt) return;
    gateStatus.textContent = "Đang xác minh…";
    try {
      const response = await fetch(SUPABASE_URL + "/functions/v1/verify-account", {
        method: "POST",
        headers: { "Content-Type": "application/json", apikey: SUPABASE_PUBLISHABLE_KEY },
        body: JSON.stringify({ token }),
        signal: AbortSignal.timeout(15000)
      });
      if (!response.ok || (await response.json()).success !== true) {
        return fail("Xác minh chưa thành công. Vui lòng thử lại.");
      }
      if (generation !== attempt) return;
      clearChallenge();
      verifiedUntil = Date.now() + 300000;
      authGate.hidden = true;
      authTabs.hidden = authForm.hidden = false;
      setAuthMode("signin");
    } catch {
      fail("Không thể kết nối dịch vụ xác minh. Vui lòng thử lại.");
    }
  }

  if (!window.turnstile) return fail("Cloudflare chưa tải xong. Vui lòng thử lại.");
  try {
    widgetId = window.turnstile.render(challenge, {
        sitekey: challenge.dataset.sitekey,
        action: "account",
        size: "flexible",
        retry: "never",
        callback: verify,
        "expired-callback": () => fail("Xác minh đã hết hạn."),
        "error-callback": code => {
          fail(String(code) === "110200"
            ? "Tên miền này chưa được phép dùng Turnstile."
            : "Cloudflare chưa thể xác minh. Vui lòng thử lại.");
          return true;
        }
    });
  } catch {
    fail("Không thể tải bước xác minh.");
  }
}

function closeAuth() {
  clearChallenge();
  authForm.reset();
  authForm.hidden = authTabs.hidden = true;
  authModal.classList.remove("open");
  authModal.setAttribute("aria-hidden", "true");
}

function goHome() {
  document.getElementById("about").scrollIntoView();
}

authButton.addEventListener("click", () => {
  authModal.classList.add("open");
  authModal.setAttribute("aria-hidden", "false");
  beginChallenge();
});
userAvatarButton.addEventListener("click", () => {
  document.querySelector('.nav-link[href="#settings"]').click();
  document.querySelector('.settings-tab[data-panel="account"]').click();
});
retryChallenge.addEventListener("click", beginChallenge);
closeAuthModal.addEventListener("click", closeAuth);
authModal.addEventListener("click", event => {
  if (event.target === authModal && !submitting) closeAuth();
});
signInTab.addEventListener("click", () => setAuthMode("signin"));
signUpTab.addEventListener("click", () => setAuthMode("signup"));
authPasswordToggle.addEventListener("click", () => {
  const show = authPassword.type === "password";
  authPassword.type = show ? "text" : "password";
  authPasswordToggle.textContent = show ? "○" : "◉";
});

function authError(message) {
  authHint.classList.add("error");
  authHint.textContent = message;
}

async function registerAccount(username, email, password) {
  const validation = validateAccountInput(username, "", password);
  if (validation) return authError(validation);
  if (!email || !authEmail.validity.valid || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return authError("Email không hợp lệ.");
  }
  if (password !== authConfirmPassword.value) return authError("Mật khẩu xác nhận không khớp.");

  const existing = await supabaseClient.from("profiles").select("id").eq("username", username).maybeSingle();
  if (existing.error) return authError("Không thể kiểm tra tên đăng nhập. Vui lòng thử lại.");
  if (existing.data) return authError("Tên đăng nhập đã được sử dụng.");

  const { data, error } = await supabaseClient.auth.signUp({
    email, password,
    options: {
      emailRedirectTo: new URL(".", location.href).href,
      data: { username }
    }
  });
  if (error || !data.user) {
    return authError(error?.status === 429
      ? "Đã đạt giới hạn gửi email. Vui lòng thử lại sau."
      : "Chưa thể đăng ký. Kiểm tra thông tin hoặc thử lại sau.");
  }
  if (data.session) return finishSignIn();
  setAuthMode("signin");
  authIdentity.value = email;
  authHint.textContent = "Nếu email đủ điều kiện đăng ký, hãy mở thư xác nhận của KINZ hoặc Supabase, kiểm tra cả thư rác, rồi đăng nhập.";
  authPassword.focus();
}

async function finishSignIn() {
  closeAuth();
  goHome();
  showAuthToast("Bạn đã đăng nhập thành công.", "success");
}

async function loginAccount(identity, password) {
  let email = identity;
  const invalid = "Tên đăng nhập, email hoặc mật khẩu chưa đúng.";
  if (!identity.includes("@")) {
    const { data, error } = await supabaseClient.from("profiles")
      .select("email").eq("username", identity).maybeSingle();
    if (error) return authError("Không thể kiểm tra tài khoản. Vui lòng thử lại.");
    if (!data?.email) return authError(invalid);
    email = data.email;
  }
  const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
  if (error?.code === "email_not_confirmed") return authError("Vui lòng xác nhận email trước khi đăng nhập.");
  if (error?.status === 429) return authError("Bạn đã thử quá nhiều lần. Vui lòng thử lại sau.");
  if (error || !data.session) return authError(invalid);
  await finishSignIn();
}

authForm.addEventListener("submit", async event => {
  event.preventDefault();
  if (submitting || authForm.hidden) return;
  if (Date.now() >= verifiedUntil) return beginChallenge();
  const identity = authIdentity.value.trim();
  const password = authPassword.value;
  if (!identity || !password) return authError("Vui lòng điền đầy đủ thông tin.");

  const controls = [authSubmit, signInTab, signUpTab, closeAuthModal];
  submitting = true;
  controls.forEach(control => control.disabled = true);
  try {
    if (authMode === "signup") await registerAccount(identity, authEmail.value.trim(), password);
    else await loginAccount(identity, password);
  } catch {
    authError("Không thể kết nối Supabase. Vui lòng thử lại.");
  } finally {
    submitting = false;
    controls.forEach(control => control.disabled = false);
  }
});

supabaseClient.auth.onAuthStateChange(() => {
  // Supabase also emits INITIAL_SESSION when the client starts.
  setTimeout(refreshAccountUI, 0);
});
function activatePortfolioTab(tab) {

  const tabs = [
    portfolioHeroTab,
    portfolioAboutTab,
    portfolioContactTab
  ];

  const panels = [
    portfolioHeroPanel,
    portfolioAboutPanel,
    portfolioContactPanel
  ];

  tabs.forEach(tabButton => {
    tabButton?.classList.remove("active");
  });

  panels.forEach(panel => {
    panel?.classList.remove("portfolio-panel-active");
  });

  let activeTab = null;
  let activePanel = null;

  if (tab === "hero") {
    activeTab = portfolioHeroTab;
    activePanel = portfolioHeroPanel;
  }

  if (tab === "about") {
    activeTab = portfolioAboutTab;
    activePanel = portfolioAboutPanel;
  }

  if (tab === "contact") {
    activeTab = portfolioContactTab;
    activePanel = portfolioContactPanel;
  }

  if (!activeTab || !activePanel) return;

  activeTab.classList.add("active");

  activePanel.classList.add("portfolio-panel-active");
}
/* ==========================================
   2.5.6.3 — MY JOURNEY GALLERY
========================================== */

const journeyModal =
  document.getElementById("journeyModal");

const closeJourneyModal =
  document.getElementById("closeJourneyModal");

const journeyGallery =
  document.getElementById("journeyGallery");

const openJourney =
  document.getElementById("openJourney");
const journeyOwnerControls =
  document.getElementById("journeyOwnerControls");

const addJourneyImage =
  document.getElementById("addJourneyImage");

const journeyImageInput =
  document.getElementById("journeyImageInput");

const journeyOwnerList =
  document.getElementById("journeyOwnerList");
  const journeyUploadForm =
  document.getElementById("journeyUploadForm");

const journeyCaptionInput =
  document.getElementById("journeyCaptionInput");

const cancelJourneyUpload =
  document.getElementById("cancelJourneyUpload");

const confirmJourneyUpload =
  document.getElementById("confirmJourneyUpload");

async function loadJourneyImages() {
  if (!journeyGallery) return;

  const images = await supabaseClient
    .from("journey_images")
    .select("id,image_url,caption")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  renderJourneyImages(images);
  return images;
}

function renderJourneyImages({ data, error }) {

  if (error) {

    console.error(
      "Journey images load error:",
      error
    );

    journeyGallery.innerHTML = `
      <div class="journey-empty">
        <span>Unable to load My Journey.</span>
        <p>Please try again later.</p>
      </div>
    `;

    return;
  }

  if (!data || data.length === 0) {

    journeyGallery.innerHTML = `
      <div class="journey-empty">
        <span>No journey yet.</span>
        <p>My journey will appear here.</p>
      </div>
    `;

    return;
  }

  const fragment = document.createDocumentFragment();
  data.forEach((item) => {

    const article =
      document.createElement("article");

    article.className = "journey-item";

    article.innerHTML = `
      <div class="journey-image-wrap">

        <img
          class="journey-image" decoding="async"
          src="${escapeHTML(item.image_url)}"
          alt="${escapeHTML(item.caption || "My Journey image")}"
          loading="lazy">

      </div>

<div class="journey-caption">

  <p>
    ${escapeHTML(item.caption || "")}
  </p>

  <div class="journey-actions">

    <button
      class="journey-like-button"
      type="button"
      data-id="${item.id}"
      aria-label="Like this image">

      <span class="journey-heart">♡</span>

      <span
        class="journey-like-count"
        data-like-count="${item.id}">
        0
      </span>

    </button>

<button
  class="journey-comment-toggle"
  type="button"
  data-id="${item.id}"
  aria-label="View comments">

  <span
    class="journey-comment-icon"
    aria-hidden="true">

    <svg
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg">

      <path
        d="M20 11.5C20 15.09 16.42 18 12 18C10.83 18 9.72 17.8 8.75 17.45L4 20L5.35 16.05C4.5 14.82 4 13.23 4 11.5C4 7.91 7.58 5 12 5C16.42 5 20 7.91 20 11.5Z"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round">
      </path>

    </svg>

  </span>

  <span
    class="journey-comment-count"
    data-comment-count="${item.id}">
    0
  </span>

</button>
  </div>

  <div
    class="journey-comments"
    data-comments="${item.id}"
    hidden>

    <div
      class="journey-comment-list"
      data-comment-list="${item.id}">
    </div>

    <div
      class="journey-comment-form"
      data-comment-form="${item.id}"
      hidden>

      <textarea
        class="journey-comment-input"
        data-comment-input="${item.id}"
        maxlength="500"
        placeholder="Viết bình luận..."></textarea>

      <button
        class="dark-button journey-comment-submit"
        type="button"
        data-comment-submit="${item.id}">
        Comment <span>↗</span>
      </button>

    </div>

  </div>

</div>
    `;

    fragment.appendChild(article);
  });
  journeyGallery.replaceChildren(fragment);
}
async function loadJourneyLikeCounts() {

  const { data, error } =
    await supabaseClient
      .from("journey_likes")
      .select("journey_id");

  if (error) {

    console.error(
      "Journey like count error:",
      error
    );

    return;
  }

  const counts = {};

  (data || []).forEach((like) => {

    counts[like.journey_id] =
      (counts[like.journey_id] || 0) + 1;

  });

  document
    .querySelectorAll("[data-like-count]")
    .forEach((counter) => {

      const journeyId =
        counter.dataset.likeCount;

      counter.textContent =
        counts[journeyId] || 0;

    });
}
async function loadJourneyCommentCounts() {

  const { data, error } =
    await supabaseClient
      .from("journey_comments")
      .select("journey_id");

  if (error) {

    console.error(
      "Journey comment count error:",
      error
    );

    return;
  }

  const counts = {};

  (data || []).forEach((comment) => {

    counts[comment.journey_id] =
      (counts[comment.journey_id] || 0) + 1;

  });

  document
    .querySelectorAll(
      "[data-comment-count]"
    )
    .forEach((counter) => {

      const journeyId =
        counter.dataset.commentCount;

      counter.textContent =
        counts[journeyId] || 0;

    });
}
function getJourneyVisitorId() {

  let visitorId =
    localStorage.getItem("journey-visitor-id");

  if (!visitorId) {

    visitorId =
      crypto.randomUUID();

    localStorage.setItem(
      "journey-visitor-id",
      visitorId
    );

  }

  return visitorId;
}
function setJourneyLiked(button, liked) {
  button.classList.toggle("liked", liked);
  const heart = button.querySelector(".journey-heart");
  if (heart) heart.textContent = liked ? "♥" : "♡";
}

async function updateJourneyLikeStates() {
  const buttons = [...journeyGallery.querySelectorAll(".journey-like-button")];
  if (!buttons.length) return;
  const session = await getSession();
  const userId = session?.user?.id;
  const identity = userId || getJourneyVisitorId();

  // Bound URL length even when the gallery contains hundreds of UUIDs.
  const batchSize = 40;
  const batches = [];
  for (let start = 0; start < buttons.length; start += batchSize) {
    batches.push(buttons.slice(start, start + batchSize));
  }
  await Promise.all(batches.map(async batch => {
    const { data, error } = await supabaseClient
      .from("journey_likes")
      .select("journey_id")
      .eq(userId ? "user_id" : "visitor_id", identity)
      .in("journey_id", batch.map(button => button.dataset.id));

    if (error) {
      console.error("Journey like state error:", error);
      return;
    }
    const liked = new Set(data.map(row => String(row.journey_id)));
    for (const button of batch) {
      setJourneyLiked(button, liked.has(button.dataset.id));
    }
  }));
}
async function canCommentOnJourney() {

  const session =
    await getSession();

  return !!session?.user;
}
async function loadJourneyComments(journeyId) {

  const list =
    document.querySelector(
      `[data-comment-list="${journeyId}"]`
    );

  if (!list) return;

  list.innerHTML = "";

  /* ==========================================
     LOAD COMMENTS
  ========================================== */

  const { data, error } =
    await supabaseClient
      .from("journey_comments")
      .select(`
        id,
        journey_id,
        user_id,
        content,
        created_at
      `)
      .eq("journey_id", journeyId)
      .order("created_at", {
        ascending: true
      });

  if (error) {

    console.error(
      "Journey comments load error:",
      error
    );

    list.innerHTML = `
      <p class="journey-empty">
        Không thể tải bình luận.
      </p>
    `;

    return;
  }

  if (!data || data.length === 0) {

    list.innerHTML = `
      <p class="journey-empty">
        Chưa có bình luận.
      </p>
    `;

    return;
  }


  /* ==========================================
     LOAD USERNAMES SEPARATELY
  ========================================== */

  const userIds = [
    ...new Set(
      data
        .map(comment => comment.user_id)
        .filter(Boolean)
    )
  ];

  let profilesMap = {};

  if (userIds.length > 0) {

    const {
      data: profiles,
      error: profilesError
    } = await supabaseClient
      .from("profiles")
      .select("id, username, avatar_url")
      .in("id", userIds);

    if (profilesError) {

      console.error(
        "Journey comment profiles error:",
        profilesError
      );

    } else {

(profiles || []).forEach(profile => {

  profilesMap[profile.id] = {
    username:
      profile.username || "User",

    avatar_url:
      profile.avatar_url || ""
  };

});

    }

  }


  /* ==========================================
     CURRENT USER / OWNER
  ========================================== */

  const session =
    await getSession();

  const currentUserId =
    session?.user?.id || null;

  const owner =
    await isOwner();


  /* ==========================================
     RENDER COMMENTS
  ========================================== */

  data.forEach((comment) => {

    const article =
      document.createElement("article");

    article.className =
      "journey-comment";

const profile =
  profilesMap[comment.user_id] || {};

const username =
  profile.username || "User";

    const canEdit =
      currentUserId === comment.user_id;

    const canDelete =
      canEdit || owner;


    article.innerHTML = `

<div class="journey-comment-content">

  <div class="journey-comment-user">

    <img
      class="journey-comment-avatar"
      src="${escapeHTML(
        profile.avatar_url ||
        "assets/profile.jpg"
      )}"
      alt="${escapeHTML(username)} avatar"
      loading="lazy"
      onerror="this.onerror=null;this.src='assets/profile.jpg';"
    >

    <span class="journey-comment-author">
      ${escapeHTML(username)}
    </span>

  </div>

  <span class="journey-comment-text">
    ${escapeHTML(
      comment.content || ""
    )}
  </span>

</div>

      ${
        canEdit || canDelete
          ? `
            <div class="journey-comment-actions">

              ${
                canEdit
                  ? `
                    <button
                      class="edit-journey-comment"
                      type="button"
                      data-id="${comment.id}">
                      Edit
                    </button>
                  `
                  : ""
              }

              ${
                canDelete
                  ? `
                    <button
                      class="delete-journey-comment"
                      type="button"
                      data-id="${comment.id}">
                      Delete
                    </button>
                  `
                  : ""
              }

            </div>
          `
          : ""
      }

    `;

    list.appendChild(article);

  });

}
journeyGallery?.addEventListener(
  "click",
  async (event) => {

    const toggle =
      event.target.closest(
        ".journey-comment-toggle"
      );

    if (!toggle) return;

    const journeyId =
      toggle.dataset.id;

    if (!journeyId) return;

    const comments =
      document.querySelector(
        `[data-comments="${journeyId}"]`
      );

    if (!comments) return;

    const form =
      document.querySelector(
        `[data-comment-form="${journeyId}"]`
      );

    const canComment =
      await canCommentOnJourney();

    const shouldOpen =
      comments.hidden;

    comments.hidden =
      !shouldOpen;

    if (shouldOpen) {

      await loadJourneyComments(
        journeyId
      );

      if (form) {

        form.hidden =
          !canComment;

      }

    } else {

      if (form) {

        form.hidden = true;

      }

    }

  }
);
journeyGallery?.addEventListener(
  "click",
  async (event) => {

    const submit =
      event.target.closest(
        ".journey-comment-submit"
      );

    if (!submit) return;

    const journeyId =
      submit.dataset.commentSubmit;

    if (!journeyId) return;

    const session =
      await getSession();

    if (!session?.user) {

      showAuthToast(
        "Bạn cần đăng nhập để bình luận.",
        "error"
      );

      return;
    }

    const input =
      document.querySelector(
        `[data-comment-input="${journeyId}"]`
      );

    if (!input) return;

    const content =
      input.value.trim();

    if (!content) {

      showAuthToast(
        "Bình luận không được để trống.",
        "error"
      );

      return;
    }

    if (content.length > 500) {

      showAuthToast(
        "Bình luận không được vượt quá 500 ký tự.",
        "error"
      );

      return;
    }

    submit.disabled = true;

    try {

     const { data: insertedComment, error: insertError } =
  await supabaseClient
    .from("journey_comments")
    .insert({
      journey_id: journeyId,
      user_id: session.user.id,
      content: content
    })
    .select()
    .single();

if (insertError) {

  console.error(
    "Journey comment INSERT error:",
    insertError
  );

  showAuthToast(
    insertError.message ||
    "Không thể gửi bình luận.",
    "error"
  );

  return;
}

console.log(
  "Journey comment inserted:",
  insertedComment
);

input.value = "";

await loadJourneyComments(journeyId);

await loadJourneyCommentCounts();

      if (error) {

        console.error(
          "Journey comment insert error:",
          error
        );

        showAuthToast(
          "Không thể gửi bình luận.",
          "error"
        );

        return;
      }

      input.value = "";

      await loadJourneyComments(
        journeyId
      );

    } finally {

      submit.disabled = false;

    }

  }
);
journeyGallery?.addEventListener(
  "click",
  async (event) => {

    const editButton =
      event.target.closest(
        ".edit-journey-comment"
      );

    if (!editButton) return;

    const commentId =
      editButton.dataset.id;

    if (!commentId) return;

    const session =
      await getSession();

    if (!session?.user) {

      showAuthToast(
        "Bạn cần đăng nhập.",
        "error"
      );

      return;
    }

    const { data: comment, error } =
      await supabaseClient
        .from("journey_comments")
        .select(
          "id, journey_id, user_id, content"
        )
        .eq("id", commentId)
        .single();

    if (error || !comment) {

      showAuthToast(
        "Không tìm thấy bình luận.",
        "error"
      );

      return;
    }

    if (
      comment.user_id !==
      session.user.id
    ) {

      showAuthToast(
        "Bạn chỉ có thể sửa bình luận của mình.",
        "error"
      );

      return;
    }
const article =
  editButton.closest(".journey-comment");

if (!article) return;
article.innerHTML = `
  <div class="journey-comment-edit">

    <textarea
      class="journey-comment-edit-input"
      maxlength="500"
      rows="3">${escapeHTML(
        comment.content || ""
      )}</textarea>

    <div class="journey-comment-edit-actions">

      <button
        type="button"
        class="cancel-journey-comment-edit"
        data-id="${comment.id}">
        Cancel
      </button>

      <button
        type="button"
        class="save-journey-comment-edit"
        data-id="${comment.id}">
        Save
      </button>

    </div>

  </div>
`;
  }
);

journeyGallery?.addEventListener(
  "click",
  async (event) => {

    const saveButton =
      event.target.closest(
        ".save-journey-comment-edit"
      );

    const cancelButton =
      event.target.closest(
        ".cancel-journey-comment-edit"
      );

    if (!saveButton && !cancelButton) {
      return;
    }

    const button =
      saveButton || cancelButton;

    const commentId =
      button.dataset.id;

    if (!commentId) return;

    const article =
      button.closest(".journey-comment");

    if (!article) return;

    /* ==========================
       CANCEL
    ========================== */

    if (cancelButton) {

      const {
        data: comment,
        error
      } = await supabaseClient
        .from("journey_comments")
        .select(
          "id, journey_id, user_id, content"
        )
        .eq("id", commentId)
        .single();

      if (error || !comment) {
        return;
      }

      await loadJourneyComments(
        comment.journey_id
      );

      return;
    }

    /* ==========================
       SAVE
    ========================== */

    const input =
      article.querySelector(
        ".journey-comment-edit-input"
      );

    if (!input) return;

    const content =
      input.value.trim();

    if (!content) {

      showAuthToast(
        "Bình luận không được để trống.",
        "error"
      );

      return;
    }

    if (content.length > 500) {

      showAuthToast(
        "Bình luận không được vượt quá 500 ký tự.",
        "error"
      );

      return;
    }

    const session =
      await getSession();

    if (!session?.user) {

      showAuthToast(
        "Bạn cần đăng nhập.",
        "error"
      );

      return;
    }

    const {
      error: updateError
    } = await supabaseClient
      .from("journey_comments")
      .update({
        content: content
      })
      .eq("id", commentId)
      .eq(
        "user_id",
        session.user.id
      );
if (updateError) {

  console.error(
    "Journey comment update error:",
    updateError
  );

  showAuthToast(
    "Không thể sửa bình luận.",
    "error"
  );

  return;
}
    const {
      data: updatedComment,
      error: fetchError
    } = await supabaseClient
      .from("journey_comments")
      .select(
        "journey_id"
      )
      .eq("id", commentId)
      .single();

    if (fetchError || !updatedComment) {
      return;
    }

    await loadJourneyComments(
      updatedComment.journey_id
    );

  }
);
journeyGallery?.addEventListener(
  "click",
  async (event) => {

    const deleteButton =
      event.target.closest(
        ".delete-journey-comment"
      );

    if (!deleteButton) return;
    const confirmed =
  window.confirm(
    "Bạn có chắc muốn xóa bình luận này?"
  );

if (!confirmed) return;

    const commentId =
      deleteButton.dataset.id;

    if (!commentId) return;

    const session =
      await getSession();

    if (!session?.user) {

      showAuthToast(
        "Bạn cần đăng nhập.",
        "error"
      );

      return;
    }

    const owner =
      await isOwner();

    const { data: comment, error } =
      await supabaseClient
        .from("journey_comments")
        .select(
          "id, journey_id, user_id"
        )
        .eq("id", commentId)
        .single();

    if (error || !comment) {

      showAuthToast(
        "Không tìm thấy bình luận.",
        "error"
      );

      return;
    }

    const canDelete =
      owner ||
      comment.user_id === session.user.id;

    if (!canDelete) {

      showAuthToast(
        "Bạn không có quyền xóa bình luận này.",
        "error"
      );

      return;
    }

const commentConfirmed =
  window.confirm(
    "Bạn có chắc muốn xóa bình luận này?"
  );

if (!commentConfirmed) return;

    let deleteQuery =
      supabaseClient
        .from("journey_comments")
        .delete()
        .eq("id", commentId);

    if (!owner) {

      deleteQuery =
        deleteQuery.eq(
          "user_id",
          session.user.id
        );

    }

    const { error: deleteError } =
      await deleteQuery;

    if (deleteError) {

      console.error(
        "Journey comment delete error:",
        deleteError
      );

      showAuthToast(
        "Không thể xóa bình luận.",
        "error"
      );

      return;
    }

    await loadJourneyComments(
      comment.journey_id
    );

  }
);

journeyGallery?.addEventListener(
  "click",
  async (event) => {

    const button =
      event.target.closest(
        ".journey-like-button"
      );

    if (!button) return;

    const journeyId =
      button.dataset.id;

    if (!journeyId) return;

    button.disabled = true;

    try {

      const session =
        await getSession();

      let query =
        supabaseClient
          .from("journey_likes")
          .select("id")
          .eq("journey_id", journeyId);

      if (session?.user) {

        query = query
          .eq(
            "user_id",
            session.user.id
          );

      } else {

        query = query
          .eq(
            "visitor_id",
            getJourneyVisitorId()
          );

      }

      const { data: existingLike } =
        await query.maybeSingle();


      if (existingLike) {

        let deleteQuery =
  supabaseClient
    .from("journey_likes")
    .delete()
    .eq("id", existingLike.id);

if (session?.user) {

  deleteQuery =
    deleteQuery.eq(
      "user_id",
      session.user.id
    );

} else {

  deleteQuery =
    deleteQuery.eq(
      "visitor_id",
      getJourneyVisitorId()
    );
}

const { error } =
  await deleteQuery;

        if (error) {

          console.error(
            "Journey unlike error:",
            error
          );

          return;
        }

      } else {

        const payload = {
          journey_id: journeyId
        };

        if (session?.user) {

          payload.user_id =
            session.user.id;

        } else {

          payload.visitor_id =
            getJourneyVisitorId();

        }

        const { error } =
          await supabaseClient
            .from("journey_likes")
            .insert(payload);

        if (error) {

          console.error(
            "Journey like error:",
            error
          );

          showAuthToast(
            "Không thể thích ảnh này.",
            "error"
          );

          return;
        }

      }

      setJourneyLiked(button, !existingLike);
      await loadJourneyLikeCounts();

    } finally {

      button.disabled = false;

    }

  }
);
async function refreshJourney() {
  const [images, owner] = await Promise.all([loadJourneyImages(), isOwner()]);
  if (journeyOwnerControls) journeyOwnerControls.hidden = !owner;
  if (owner && images) renderJourneyOwnerList(images);
  if (!images?.data?.length) return;
  await Promise.all([
    loadJourneyLikeCounts(),
    loadJourneyCommentCounts(),
    updateJourneyLikeStates()
  ]);
}

function renderJourneyOwnerList({ data, error }) {
  if (!journeyOwnerList) return;

  if (error) {

    console.error(
      "Journey owner list error:",
      error
    );

    journeyOwnerList.innerHTML = `
      <p class="journey-empty">
        Không thể tải danh sách Journey.
      </p>
    `;

    return;
  }

  if (!data || data.length === 0) {

    journeyOwnerList.innerHTML = `
      <p class="journey-empty">
        Chưa có ảnh nào.
      </p>
    `;

    return;
  }

  journeyOwnerList.innerHTML = "";

  data.forEach((item, index) => {

    const row =
      document.createElement("div");

    row.className = "journey-owner-item";

    row.innerHTML = `
      <img
        class="journey-owner-thumb" loading="lazy" decoding="async"
        src="${escapeHTML(item.image_url)}"
        alt="Journey ${index + 1}">

      <div class="journey-owner-caption">

        <strong>
          Journey ${String(index + 1).padStart(2, "0")}
        </strong>

        <span>
          ${escapeHTML(item.caption || "No caption")}
        </span>

      </div>

<div class="journey-owner-actions">

  <button
    class="move-journey-up"
    type="button"
    data-id="${item.id}"
    ${index === 0 ? "disabled" : ""}
    aria-label="Move Journey up">
    ↑
  </button>

  <button
    class="move-journey-down"
    type="button"
    data-id="${item.id}"
    ${index === data.length - 1 ? "disabled" : ""}
    aria-label="Move Journey down">
    ↓
  </button>

  <button
    class="edit-journey"
    type="button"
    data-id="${item.id}">
    Edit
  </button>

  <button
    class="delete-journey"
    type="button"
    data-id="${item.id}">
    Delete
  </button>

</div>
    `;

    journeyOwnerList.appendChild(row);

  });

}
journeyOwnerList?.addEventListener(
  "click",
  async (event) => {

    const editButton =
      event.target.closest(".edit-journey");

    const deleteButton =
      event.target.closest(".delete-journey");

    const moveUpButton =
      event.target.closest(".move-journey-up");

    const moveDownButton =
      event.target.closest(".move-journey-down");

    if (
      !editButton &&
      !deleteButton &&
      !moveUpButton &&
      !moveDownButton
    ) {
      return;
    }

    if (!(await isOwner())) {
      showAuthToast(
        "Chỉ Owner mới được quản lý My Journey.",
        "error"
      );
      return;
    }

const journeyId =
  (
    editButton ||
    deleteButton ||
    moveUpButton ||
    moveDownButton
  )?.dataset.id;

    if (!journeyId) return;

    /* ==========================================
   MOVE JOURNEY IMAGE
========================================== */

if (moveUpButton || moveDownButton) {

  const { data: images, error: imagesError } =
    await supabaseClient
      .from("journey_images")
      .select("id, sort_order")
      .order("sort_order", {
        ascending: true
      })
      .order("created_at", {
        ascending: true
      });

  if (imagesError || !images) {

    console.error(
      "Journey reorder load error:",
      imagesError
    );

    showAuthToast(
      "Không thể sắp xếp Journey.",
      "error"
    );

    return;
  }

  const currentIndex =
    images.findIndex(
      (image) =>
        String(image.id) ===
        String(journeyId)
    );

  if (currentIndex === -1) {
    return;
  }

  const targetIndex =
    moveUpButton
      ? currentIndex - 1
      : currentIndex + 1;

  /* Không cho vượt quá đầu/cuối */
  if (
    targetIndex < 0 ||
    targetIndex >= images.length
  ) {
    return;
  }

  const currentImage =
    images[currentIndex];

  const targetImage =
    images[targetIndex];

  const currentOrder =
    currentImage.sort_order;

  const targetOrder =
    targetImage.sort_order;

  /*
    Tạo giá trị tạm để tránh
    hai record cùng sort_order
  */
  const temporaryOrder =
    Math.min(
      ...images.map(
        (image) =>
          Number(image.sort_order) || 0
      )
    ) - 1;

  /* ==========================
     STEP 1
     Current → temporary
  ========================== */

  const { error: tempError } =
    await supabaseClient
      .from("journey_images")
      .update({
        sort_order: temporaryOrder
      })
      .eq("id", currentImage.id);

  if (tempError) {

    console.error(
      "Journey temporary reorder error:",
      tempError
    );

    showAuthToast(
      "Không thể thay đổi vị trí.",
      "error"
    );

    return;
  }

  /* ==========================
     STEP 2
     Target → Current order
  ========================== */

  const { error: targetError } =
    await supabaseClient
      .from("journey_images")
      .update({
        sort_order: currentOrder
      })
      .eq("id", targetImage.id);

  if (targetError) {

    console.error(
      "Journey target reorder error:",
      targetError
    );

    /* Khôi phục current */
    await supabaseClient
      .from("journey_images")
      .update({
        sort_order: currentOrder
      })
      .eq("id", currentImage.id);

    showAuthToast(
      "Không thể thay đổi vị trí.",
      "error"
    );

    return;
  }

  /* ==========================
     STEP 3
     Current → Target order
  ========================== */

  const { error: currentError } =
    await supabaseClient
      .from("journey_images")
      .update({
        sort_order: targetOrder
      })
      .eq("id", currentImage.id);

  if (currentError) {

    console.error(
      "Journey current reorder error:",
      currentError
    );

    showAuthToast(
      "Không thể hoàn tất việc sắp xếp.",
      "error"
    );

    return;
  }

  showAuthToast(
    "Đã thay đổi vị trí Journey.",
    "success"
  );

  await refreshJourney();

  return;
}


    /* ==========================================
       EDIT CAPTION
    ========================================== */

    if (editButton) {

      const { data: item, error } =
        await supabaseClient
          .from("journey_images")
          .select("id, caption")
          .eq("id", journeyId)
          .single();

      if (error || !item) {

        console.error(
          "Journey edit load error:",
          error
        );

        showAuthToast(
          "Không thể tải thông tin ảnh.",
          "error"
        );

        return;
      }

      const newCaption =
        window.prompt(
          "Chỉnh sửa caption:",
          item.caption || ""
        );

      if (newCaption === null) return;

      const caption =
        newCaption.trim();

      if (caption.length > 300) {

        showAuthToast(
          "Caption không được vượt quá 300 ký tự.",
          "error"
        );

        return;
      }

      const { error: updateError } =
        await supabaseClient
          .from("journey_images")
          .update({
            caption: caption
          })
          .eq("id", journeyId);

      if (updateError) {

        console.error(
          "Journey caption update error:",
          updateError
        );

        showAuthToast(
          "Không thể cập nhật caption.",
          "error"
        );

        return;
      }

      showAuthToast(
        "Đã cập nhật caption.",
        "success"
      );

      await refreshJourney();

      return;
    }


    /* ==========================================
       DELETE IMAGE
    ========================================== */

    if (deleteButton) {

      const confirmed =
        window.confirm(
          "Bạn có chắc muốn xóa ảnh này khỏi My Journey?"
        );

      if (!confirmed) return;


      const { data: item, error } =
        await supabaseClient
          .from("journey_images")
          .select("id, storage_path")
          .eq("id", journeyId)
          .single();

      if (error || !item) {

        console.error(
          "Journey delete load error:",
          error
        );

        showAuthToast(
          "Không thể tìm thấy ảnh.",
          "error"
        );

        return;
      }


      /* Xóa file trong Storage trước */

      if (item.storage_path) {

        const { error: storageError } =
          await supabaseClient
            .storage
            .from("Journey")
            .remove([
              item.storage_path
            ]);

        if (storageError) {

          console.error(
            "Journey storage delete error:",
            storageError
          );

          showAuthToast(
            "Không thể xóa file ảnh trong Storage.",
            "error"
          );

          return;
        }

      }


      /* Sau đó xóa record Database */

      const { error: databaseError } =
        await supabaseClient
          .from("journey_images")
          .delete()
          .eq("id", journeyId);

      if (databaseError) {

        console.error(
          "Journey database delete error:",
          databaseError
        );

        showAuthToast(
          "File đã được xử lý nhưng không thể xóa dữ liệu ảnh.",
          "error"
        );

        return;
      }


      showAuthToast(
        "Đã xóa ảnh khỏi My Journey.",
        "success"
      );

      await refreshJourney();

    }

  }
);
 
journeyImageInput?.addEventListener(
  "change",
  () => {

    const file =
      journeyImageInput.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {

      showAuthToast(
        "Vui lòng chọn một tệp hình ảnh.",
        "error"
      );

      journeyImageInput.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {

      showAuthToast(
        "Ảnh không được vượt quá 10 MB.",
        "error"
      );

      journeyImageInput.value = "";
      return;
    }

    journeyCaptionInput.value = "";

    journeyUploadForm.hidden = false;

    setTimeout(() => {
      journeyCaptionInput.focus();
    }, 50);

  }
);
cancelJourneyUpload?.addEventListener(
  "click",
  () => {

    journeyImageInput.value = "";

    journeyCaptionInput.value = "";

    journeyUploadForm.hidden = true;

  }
);
confirmJourneyUpload?.addEventListener(
  "click",
  async () => {

    if (!(await isOwner())) {

      showAuthToast(
        "Chỉ Owner mới được thêm ảnh.",
        "error"
      );

      return;
    }

    const file =
      journeyImageInput.files?.[0];

    if (!file) {

      showAuthToast(
        "Bạn chưa chọn ảnh.",
        "error"
      );

      return;
    }

    const caption =
      journeyCaptionInput.value.trim();

    if (caption.length > 300) {

      showAuthToast(
        "Caption quá dài.",
        "error"
      );

      return;
    }

    confirmJourneyUpload.disabled = true;

    try {

      const session =
        await getSession();

      if (!session) {

        showAuthToast(
          "Phiên đăng nhập đã hết hạn.",
          "error"
        );

        return;
      }

      const userId =
        session.user.id;

      const extension =
        file.name.split(".").pop()?.toLowerCase() || "jpg";

      const uniqueName =
        `${crypto.randomUUID()}.${extension}`;

      const storagePath =
        `${userId}/${uniqueName}`;

      const { error: uploadError } =
        await supabaseClient
          .storage
          .from("Journey")
          .upload(
            storagePath,
            file,
            {
              cacheControl: "3600",
              upsert: false,
              contentType: file.type
            }
          );

      if (uploadError) {

        console.error(
          "Journey upload error:",
          uploadError
        );

        showAuthToast(
          "Upload ảnh thất bại.",
          "error"
        );

        return;
      }

      const { data: publicData } =
        supabaseClient
          .storage
          .from("Journey")
          .getPublicUrl(storagePath);

      const imageUrl =
        publicData?.publicUrl;

      if (!imageUrl) {

        showAuthToast(
          "Không lấy được URL ảnh.",
          "error"
        );

        return;
      }

      const { data: existingImages } =
        await supabaseClient
          .from("journey_images")
          .select("sort_order")
          .order("sort_order", {
            ascending: false
          })
          .limit(1);

      const nextOrder =
        existingImages?.length
          ? (existingImages[0].sort_order || 0) + 1
          : 0;

      const { error: insertError } =
        await supabaseClient
          .from("journey_images")
          .insert({
            image_url: imageUrl,
            storage_path: storagePath,
            caption: caption,
            sort_order: nextOrder
          });

      if (insertError) {

        console.error(
          "Journey database error:",
          insertError
        );

        // Nếu database insert thất bại,
        // xóa file vừa upload để tránh file rác.
        await supabaseClient
          .storage
          .from("Journey")
          .remove([storagePath]);

        showAuthToast(
          "Không thể lưu thông tin ảnh.",
          "error"
        );

        return;
      }

      showAuthToast(
        "Đã thêm ảnh vào My Journey.",
        "success"
      );

      journeyImageInput.value = "";

      journeyCaptionInput.value = "";

      journeyUploadForm.hidden = true;

      await refreshJourney();

    } catch (error) {

      console.error(
        "Journey upload unexpected error:",
        error
      );

      showAuthToast(
        "Đã xảy ra lỗi khi upload ảnh.",
        "error"
      );

    } finally {

      confirmJourneyUpload.disabled = false;

    }

  }
);
openJourney?.addEventListener(
  "click",
  async () => {

    await refreshJourney();

    journeyModal?.classList.add("open");

    journeyModal?.setAttribute(
      "aria-hidden",
      "false"
    );
    setTimeout(() => {
  closeJourneyModal?.focus();
}, 50);

  }
);
closeJourneyModal?.addEventListener(
  "click",
  () => {

    journeyModal?.classList.remove("open");

    journeyModal?.setAttribute(
      "aria-hidden",
      "true"
    );

  }
);
journeyModal?.addEventListener(
  "click",
  (event) => {

    if (event.target === journeyModal) {

      journeyModal.classList.remove("open");

      journeyModal.setAttribute(
        "aria-hidden",
        "true"
      );

    }

  }
);
document.addEventListener(
  "keydown",
  (event) => {

    if (
      event.key === "Escape" &&
      journeyModal?.classList.contains("open")
    ) {

      journeyModal.classList.remove("open");

      journeyModal.setAttribute(
        "aria-hidden",
        "true"
      );

    }

  }
);
/* =========================
   AMBIENT MOUSE LIGHT
========================= */

let pointerFramePending = false;
let pointerX = 0;
let pointerY = 0;

document.addEventListener("pointermove", event => {
  pointerX = event.clientX;
  pointerY = event.clientY;
  if (pointerFramePending) return;
  pointerFramePending = true;
  requestAnimationFrame(() => {
    pointerFramePending = false;
    body.style.setProperty("--mouse-x", pointerX + "px");
    body.style.setProperty("--mouse-y", pointerY + "px");
  });
}, { passive: true });
