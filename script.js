const video = document.getElementById("bgVideo");
const programVideo = document.getElementById("programVideo");
const voyageVideo = document.getElementById("voyageVideo");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function syncVideo() {
  [video, programVideo, voyageVideo].forEach((item) => {
    if (!item) return;
    if (reduceMotion.matches) {
      item.pause();
      return;
    }
    item.muted = true;
    const playAttempt = item.play();
    if (playAttempt) playAttempt.catch(() => {});
  });
}

syncVideo();
reduceMotion.addEventListener("change", syncVideo);

const missionsMenu = document.getElementById("missionsMenu");

missionsMenu.addEventListener("click", () => {
  missionsMenu.classList.toggle("open");
});

document.addEventListener("click", (event) => {
  if (!missionsMenu.contains(event.target)) {
    missionsMenu.classList.remove("open");
  }
});

const programVideoSection = document.querySelector(".program-video");
const programStats = document.querySelectorAll("#programStats .stat");

function updateProgramStats() {
  if (!programVideoSection || !programStats.length) return;
  if (reduceMotion.matches) {
    programStats.forEach((stat) => stat.style.setProperty("--reveal", "1"));
    return;
  }
  const travel = programVideoSection.offsetHeight - window.innerHeight;
  const progress = Math.min(
    1,
    Math.max(0, -programVideoSection.getBoundingClientRect().top / travel)
  );
  programStats.forEach((stat, index) => {
    const start = index * 0.28;
    const reveal = Math.min(1, Math.max(0, (progress - start) / 0.32));
    stat.style.setProperty("--reveal", reveal.toFixed(3));
  });
}

updateProgramStats();
window.addEventListener("scroll", updateProgramStats, { passive: true });
window.addEventListener("resize", updateProgramStats);
