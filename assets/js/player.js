// Recitation player: streams Abdul Basit Abdul Samad (murattal) per ayah from EveryAyah.com.
(function () {
  const BASE = "https://everyayah.com/data/Abdul_Basit_Murattal_192kbps/";
  const pad = (n) => String(n).padStart(3, "0");

  const audio = new Audio();
  audio.preload = "auto";
  const preload = new Audio();
  preload.preload = "auto";

  const P = {
    surah: 0,
    count: 0,
    current: 0,
    rangeEnd: 0, // play continuously until this ayah (0 = just one)
    repeat: false,
    onAyah: () => {},
    onState: () => {},
    titleFor: (n) => String(n),

    init(opts) {
      Object.assign(this, opts);
      const $ = (id) => document.getElementById(id);
      this.bar = $("player");
      this.progress = this.bar.querySelector(".progress span");
      $("pl-toggle").onclick = () => this.toggle();
      $("pl-next").onclick = () => this.step(1);
      $("pl-prev").onclick = () => this.step(-1);
      $("pl-close").onclick = () => this.stop();
      $("pl-repeat").onclick = (e) => {
        this.repeat = !this.repeat;
        e.currentTarget.setAttribute("aria-pressed", this.repeat);
      };
      audio.addEventListener("ended", () => this.ended());
      audio.addEventListener("play", () => this.state());
      audio.addEventListener("pause", () => this.state());
      audio.addEventListener("timeupdate", () => {
        if (audio.duration) this.progress.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
      });
      audio.addEventListener("error", () => {
        console.warn("audio failed for ayah", this.current);
        this.state();
      });
    },

    url(n) {
      return `${BASE}${pad(this.surah)}${pad(n)}.mp3`;
    },

    play(n, rangeEnd = 0) {
      this.current = n;
      this.rangeEnd = rangeEnd;
      audio.src = this.url(n);
      audio.play().catch(() => {});
      if (n < this.count) preload.src = this.url(n + 1);
      this.bar.classList.add("visible");
      document.getElementById("pl-title").textContent = this.titleFor(n);
      this.onAyah(n);
      this.state();
    },

    toggle() {
      if (!this.current) return this.play(1, this.count);
      audio.paused ? audio.play() : audio.pause();
    },

    isPlaying(n) {
      return this.current === n && !audio.paused;
    },

    step(d) {
      const n = this.current + d;
      if (n >= 1 && n <= this.count) this.play(n, this.rangeEnd && Math.max(this.rangeEnd, n));
    },

    ended() {
      if (this.repeat) return this.play(this.current, this.rangeEnd);
      if (this.rangeEnd && this.current < this.rangeEnd) return this.play(this.current + 1, this.rangeEnd);
      this.state();
    },

    stop() {
      audio.pause();
      this.current = 0;
      this.bar.classList.remove("visible");
      this.onAyah(0);
      this.state();
    },

    state() {
      document.getElementById("pl-toggle").textContent = audio.paused ? "▶" : "⏸";
      this.onState(!audio.paused, this.current);
    },
  };

  window.PLAYER = P;
})();
