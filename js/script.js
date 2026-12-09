const form = document.getElementById("savings-form");
const resultBox = document.getElementById("result");
const resTitle = document.getElementById("res-title");
const resRemaining = document.getElementById("res-remaining");
const resDays = document.getElementById("res-days");
const resPercent = document.getElementById("res-percent");
const progressBar = document.getElementById("progress-bar");

const formatRupiah = (value) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const goalName = document.getElementById("goal-name").value.trim();
  const targetAmount = Number(document.getElementById("target-amount").value);
  const currentAmount = Number(document.getElementById("current-amount").value);
  const dailySaving = Number(document.getElementById("daily-saving").value);

  const remaining = Math.max(0, targetAmount - currentAmount);
  const percent = Math.min(100, Math.round((currentAmount / targetAmount) * 100));
  const daysNeeded = remaining === 0 ? 0 : Math.ceil(remaining / dailySaving);

  resTitle.textContent = goalName;
  resRemaining.textContent = `Sisa dana yang dibutuhkan: ${formatRupiah(remaining)}`;
  resDays.textContent =
    daysNeeded === 0
      ? "Target sudah tercapai!"
      : `Estimasi waktu: sekitar ${daysNeeded} hari dengan setoran ${formatRupiah(dailySaving)}/hari.`;
  progressBar.style.width = `${percent}%`;
  resPercent.textContent = `Tercapai ${percent}%`;

  resultBox.classList.remove("hidden");
});
