(function () {
  function pad(value) { return String(value).padStart(2, "0"); }
  function updateCountdown(el) {
    const target = new Date(el.dataset.countdown).getTime();
    const now = Date.now();
    const remaining = target - now;
    if (!Number.isFinite(target)) { el.textContent = "Date to be announced"; return; }
    if (remaining <= 0) {
      el.innerHTML = '<div class="countdown-done">The celebration day is here!\u2728</div>';
      return;
    }
    const days = Math.floor(remaining / 86400000);
    const hours = Math.floor((remaining % 86400000) / 3600000);
    const minutes = Math.floor((remaining % 3600000) / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    const values = [days, hours, minutes, seconds];
    const labels = ["Days", "Hours", "Minutes", "Seconds"];
    el.innerHTML = values.map((value, i) => '<div class="countdown-unit"><span class="countdown-value">' + (i === 0 ? value : pad(value)) + '</span><span class="countdown-label">' + labels[i] + '</span></div>').join("");
  }
  document.querySelectorAll("[data-countdown]").forEach(function (el) {
    updateCountdown(el);
    window.setInterval(function () { updateCountdown(el); }, 1000);
  });
})();
