const APK_PATH = "https://github.com/ananddangii20/hatskala-sources/releases/download/v1.0.1/app-release.apk";
const DEMO_VIDEO_URL = "https://youtu.be/lKzBXL-3XVs?si=KzMABI_b1LH4WUn0";
const POSTER_PDF_PATH = "Avishkar Poster (2).pdf";

const downloadBtn = document.getElementById("downloadBtn");
const demoBtn = document.getElementById("demoBtn");
const posterBtn = document.getElementById("posterBtn");
const statusMsg = document.getElementById("statusMsg");

const downloadModal = document.getElementById("downloadModal");
const cancelDownloadBtn = document.getElementById("cancelDownloadBtn");
const confirmDownloadBtn = document.getElementById("confirmDownloadBtn");

function openDownloadModal() {
  downloadModal.hidden = false;
  confirmDownloadBtn.focus();
}

function closeDownloadModal() {
  downloadModal.hidden = true;
  downloadBtn.focus();
}

function triggerApkDownload() {
  const link = document.createElement("a");
  link.href = APK_PATH;
  link.download = "app-release.apk";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

downloadBtn.addEventListener("click", () => {
  openDownloadModal();
});

cancelDownloadBtn.addEventListener("click", () => {
  closeDownloadModal();
  statusMsg.textContent = "App download cancelled.";
});

confirmDownloadBtn.addEventListener("click", () => {
  closeDownloadModal();
  statusMsg.textContent = "Starting download for app-release.apk...";
  triggerApkDownload();
});

downloadModal.addEventListener("click", (event) => {
  if (event.target === downloadModal) {
    closeDownloadModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !downloadModal.hidden) {
    closeDownloadModal();
  }
});

demoBtn.addEventListener("click", () => {
  statusMsg.textContent = "Opening demo video on YouTube...";
  window.open(DEMO_VIDEO_URL, "_blank", "noopener,noreferrer");
});

posterBtn.addEventListener("click", () => {
  statusMsg.textContent = "Opening Avishkar Poster PDF...";
  window.open(encodeURI(POSTER_PDF_PATH), "_blank", "noopener,noreferrer");
});
