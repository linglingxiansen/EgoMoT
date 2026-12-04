const REAL_TASKS = [
  {
    key: "sort",
    title: "Block Sort",
    video: "assets/videos/sort.mp4",
    poster: "assets/real_posters/sort_4.jpg",
    duration: "78.1 s",
    description:
      "The left arm places the green block into the left basket, then the right arm places the red block into the right basket.",
    egomot: 70,
    robotOnly: 45,
    pi05: 60
  },
  {
    key: "fruit",
    title: "Fruit Arrangement",
    video: "assets/videos/fruit.mp4",
    poster: "assets/real_posters/fruit_4.jpg",
    duration: "86.6 s",
    description:
      "The left arm places the banana to the left of the orange, then the right arm places the starfruit to its right.",
    egomot: 65,
    robotOnly: 50,
    pi05: 65
  },
  {
    key: "relay",
    title: "Block Relay",
    video: "assets/videos/relay.mp4",
    poster: "assets/real_posters/relay_4.jpg",
    duration: "112.1 s",
    description:
      "The left arm places the blue block at the center, then the right arm picks it up and places it into the right basket.",
    egomot: 60,
    robotOnly: 40,
    pi05: 65
  },
  {
    key: "stack",
    title: "Block Stack",
    video: "assets/videos/stack.mp4",
    poster: "assets/real_posters/stack_4.jpg",
    duration: "67.3 s",
    description:
      "The left arm places the green block at the center, then the right arm stacks the orange block on top of it.",
    egomot: 65,
    robotOnly: 35,
    pi05: 50
  },
  {
    key: "drawer",
    title: "Drawer Storage",
    video: "assets/videos/drawer.mp4",
    poster: "assets/real_posters/drawer_4.jpg",
    duration: "59.3 s",
    description:
      "The left arm places the blue block into the open upper drawer, then the right arm pushes the drawer closed.",
    egomot: 70,
    robotOnly: 55,
    pi05: 65
  }
];

const GR1_VIDEO_TASKS = [
  { id: "01", title: "Bottle → Cabinet", cat: "artic", succ: 40 },
  { id: "02", title: "Can → Drawer", cat: "artic", succ: 45 },
  { id: "03", title: "Cup → Drawer", cat: "artic", succ: 28 },
  { id: "04", title: "Milk → Microwave", cat: "artic", succ: 37 },
  { id: "05", title: "Potato → Microwave", cat: "artic", succ: 35 },
  { id: "06", title: "Wine → Cabinet", cat: "artic", succ: 33 },
  { id: "07", title: "Board → Basket", cat: "rearr", succ: 44 },
  { id: "08", title: "Board → Box", cat: "rearr", succ: 46 },
  { id: "09", title: "Board → Pan", cat: "rearr", succ: 49 },
  { id: "10", title: "Board → Pot", cat: "rearr", succ: 43 },
  { id: "11", title: "Board → Tiered Basket", cat: "rearr", succ: 38 },
  { id: "12", title: "Mat → Basket", cat: "rearr", succ: 48 },
  { id: "13", title: "Mat → Bowl", cat: "rearr", succ: 46 },
  { id: "14", title: "Mat → Plate", cat: "rearr", succ: 44 },
  { id: "15", title: "Mat → Shelf", cat: "rearr", succ: 34 },
  { id: "16", title: "Plate → Bowl", cat: "rearr", succ: 47 },
  { id: "17", title: "Plate → Box", cat: "rearr", succ: 41 },
  { id: "18", title: "Plate → Pan", cat: "rearr", succ: 45 },
  { id: "19", title: "Plate → Plate", cat: "rearr", succ: 47 },
  { id: "20", title: "Tray → Box", cat: "rearr", succ: 38 },
  { id: "21", title: "Tray → Plate", cat: "rearr", succ: 45 },
  { id: "22", title: "Tray → Pot", cat: "rearr", succ: 45 },
  { id: "23", title: "Tray → Tiered Basket", cat: "rearr", succ: 41 },
  { id: "24", title: "Tray → Shelf", cat: "rearr", succ: 34 }
];

let realSpeed = 2;

function initRealVideoDemos() {
  const grid = document.getElementById("real-video-grid");
  const speedBtns = document.querySelectorAll("[data-real-speed]");
  const playAllBtn = document.getElementById("real-play-all");
  const pauseAllBtn = document.getElementById("real-pause-all");

  grid.innerHTML = REAL_TASKS.map(
    (t) => `
      <article class="video-card">
        <div class="video-wrap">
          <video class="real-demo-video" src="${t.video}" poster="${t.poster}" controls muted loop playsinline preload="metadata"></video>
        </div>
        <div class="video-card-body">
          <div class="video-card-head">
            <h3 class="video-card-title">${t.title}</h3>
            <span class="badge-gain">+${t.egomot - t.robotOnly} pp</span>
          </div>
          <p class="video-card-desc">${t.description}</p>
          <div class="video-card-metrics">
            <span class="sr-pill">EgoMoT ${t.egomot}%</span>
            <span>Robot-only ${t.robotOnly}% · π<sub>0.5</sub> ${t.pi05}% · ${t.duration}</span>
          </div>
        </div>
      </article>`
  ).join("");

  const videos = grid.querySelectorAll("video.real-demo-video");
  videos.forEach((v) => {
    v.playbackRate = realSpeed;
    v.addEventListener("loadedmetadata", () => {
      v.playbackRate = realSpeed;
    });
  });

  speedBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      realSpeed = parseFloat(btn.dataset.realSpeed);
      videos.forEach((v) => (v.playbackRate = realSpeed));
      speedBtns.forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  playAllBtn.addEventListener("click", () => {
    videos.forEach((v) => {
      v.playbackRate = realSpeed;
      v.play().catch(() => {});
    });
  });

  pauseAllBtn.addEventListener("click", () => {
    videos.forEach((v) => v.pause());
  });
}

let gr1Speed = 1;

function initGR1VideoDemos() {
  const grid = document.getElementById("gr1-video-grid");
  const filterBtns = document.querySelectorAll("[data-gr1-filter]");
  const speedBtns = document.querySelectorAll("[data-gr1-speed]");
  const playAllBtn = document.getElementById("gr1-play-all");
  const pauseAllBtn = document.getElementById("gr1-pause-all");
  let activeFilter = "all";

  function render() {
    const list = GR1_VIDEO_TASKS.filter(
      (t) => activeFilter === "all" || t.cat === activeFilter
    );

    grid.innerHTML = list
      .map((t) => {
        const pct = Math.round((t.succ / 50) * 100);
        const catLabel = t.cat === "artic" ? "Artic." : "Rearr.";
        return `
          <article class="gr1-mini-card">
            <video class="gr1-demo-video" src="assets/gr1_videos/${t.id}.mp4" controls muted loop playsinline preload="metadata"></video>
            <div class="gr1-mini-body">
              <h3 class="gr1-mini-title">${t.id} · ${t.title}</h3>
              <div class="gr1-mini-meta">
                <span class="gr1-mini-sr">${pct}% (${t.succ}/50)</span>
                <span class="gr1-mini-cat ${t.cat}">${catLabel}</span>
              </div>
            </div>
          </article>`;
      })
      .join("");

    grid.querySelectorAll("video.gr1-demo-video").forEach((v) => {
      v.playbackRate = gr1Speed;
      v.addEventListener("loadedmetadata", () => {
        v.playbackRate = gr1Speed;
      });
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.gr1Filter;
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      render();
    });
  });

  speedBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      gr1Speed = parseFloat(btn.dataset.gr1Speed);
      grid.querySelectorAll("video.gr1-demo-video").forEach((v) => {
        v.playbackRate = gr1Speed;
      });
      speedBtns.forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  playAllBtn.addEventListener("click", () => {
    grid.querySelectorAll("video.gr1-demo-video").forEach((v) => {
      v.playbackRate = gr1Speed;
      v.play().catch(() => {});
    });
  });

  pauseAllBtn.addEventListener("click", () => {
    grid.querySelectorAll("video.gr1-demo-video").forEach((v) => v.pause());
  });

  render();
}

function initResultTabs() {
  const buttons = document.querySelectorAll("[data-tab-target]");
  const panels = document.querySelectorAll(".tab-panel");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tabTarget;
      buttons.forEach((b) => b.classList.toggle("active", b === btn));
      panels.forEach((p) => p.classList.toggle("active", p.id === target));
    });
  });
}

function initLightbox() {
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbClose = document.getElementById("lightbox-close");

  document.addEventListener("click", (e) => {
    const img = e.target.closest("img[data-zoom]");
    if (!img) return;
    lbImg.src = img.src;
    lbImg.alt = img.alt || "";
    lb.classList.add("open");
  });

  function close() {
    lb.classList.remove("open");
    lbImg.src = "";
  }
  lbClose.addEventListener("click", close);
  lb.addEventListener("click", (e) => {
    if (e.target === lb) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}

function initBibtexCopy() {
  const btn = document.getElementById("copy-bib");
  const code = document.getElementById("bib-code");
  btn.addEventListener("click", () => {
    navigator.clipboard.writeText(code.textContent.trim()).then(() => {
      const orig = btn.textContent;
      btn.textContent = "Copied!";
      setTimeout(() => (btn.textContent = orig), 1800);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initRealVideoDemos();
  initGR1VideoDemos();
  initResultTabs();
  initLightbox();
  initBibtexCopy();
});
