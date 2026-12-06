const downloadBtn = document.getElementById("downloadBtn");
const demoBtn = document.getElementById("demoBtn");
const statusMsg = document.getElementById("statusMsg");

downloadBtn.addEventListener("click", () => {
  statusMsg.textContent = "Starting app download...";
  // Replace with actual app download URL when ready:
  // window.location.href = "https://example.com/app-download";
});

demoBtn.addEventListener("click", () => {
  statusMsg.textContent = "Opening demo video...";
  // Replace with actual demo video URL when ready:
  // window.open("https://example.com/demo-video", "_blank");
});
