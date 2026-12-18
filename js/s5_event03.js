const EXPAND_END = 0.6; // 고정 구간의 0~60%: 영상 확대
const TEXT_END = 0.85; // 60~85%: 문구 등장, 나머지 15%는 완성된 화면을 잠시 유지

const header = document.querySelector(".site-header");
const videoToggle = document.querySelector(".video-toggle");
const hero = document.querySelector(".hero");
const expand = document.querySelector(".expand");
const videos = document.querySelectorAll("video");
const sceneVideos = document.querySelectorAll(".scene-video");
const sceneItems = document.querySelectorAll(".scene-item");

// value가 start~end 구간에서 얼마나 진행됐는지 0~1로 돌려줍니다
function getProgress(value, start, end) {
    return Math.min(Math.max((value - start) / (end - start), 0), 1);
}
console.assert(getProgress(-1, 0, 2) === 0 && getProgress(1, 0, 2) === 0.5 && getProgress(3, 0, 2) === 1, "getProgress 계산 오류");

/* 1. 스크롤 이벤트: 스크롤 위치 → 진행률 → CSS 변수 */
function updateScroll() {
    const start = expand.offsetTop;
    const end = start + expand.offsetHeight - window.innerHeight;
    const progress = getProgress(window.scrollY, start, end);

    expand.style.setProperty("--expand", getProgress(progress, 0, EXPAND_END));
    expand.style.setProperty("--text", getProgress(progress, EXPAND_END, TEXT_END));

    header.classList.toggle("is-solid", window.scrollY > hero.offsetHeight - header.offsetHeight);
    header.classList.toggle("is-hidden", progress > 0 && progress < 1);
}

window.addEventListener("scroll", updateScroll, { passive: true });
window.addEventListener("resize", updateScroll);
updateScroll();

/* 2. 영상 재생: 화면에 보이는 영상만 재생합니다 */
const visibleVideos = new Set();
let isPaused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function updateVideos() {
    videos.forEach((video) => {
        if (!isPaused && visibleVideos.has(video)) {
            video.play().catch(() => {}); // 재생 직후 정지되거나 자동재생이 막히면 첫 장면을 그대로 보여줍니다
        } else {
            video.pause();
        }
    });
    videoToggle.textContent = isPaused ? "영상 재생" : "영상 정지";
}

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            visibleVideos.add(entry.target);
        } else {
            visibleVideos.delete(entry.target);
        }
    });
    updateVideos();
});
videos.forEach((video) => observer.observe(video));

videoToggle.addEventListener("click", () => {
    isPaused = !isPaused;
    updateVideos();
});

/* 3. 전환 배너: 선택한 항목과 같은 순서의 영상을 보여줍니다 */
function selectScene(selectedIndex) {
    sceneItems.forEach((item, index) => {
        const isActive = index === selectedIndex;
        item.classList.toggle("is-active", isActive);
        item.setAttribute("aria-pressed", isActive);
        sceneVideos[index].classList.toggle("is-active", isActive);
    });
}

sceneItems.forEach((item, index) => {
    ["mouseenter", "focus", "click"].forEach((type) => {
        item.addEventListener(type, () => selectScene(index));
    });
});

// 목록을 벗어나면 선택을 모두 해제해 기본 배경(마을 영상)으로 돌아갑니다
["mouseleave", "focusout"].forEach((type) => {
    document.querySelector(".scene-list").addEventListener(type, () => selectScene(-1));
});
