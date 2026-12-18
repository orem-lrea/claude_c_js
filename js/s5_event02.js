// 휠/터치 입력을 누적해 진행률(progress, 0~1)을 만들고, 진행률을 영상 시간에 매핑해 스크럽합니다.
const SCROLL_DISTANCE = 2000; // 진행률 0→1에 필요한 스크롤량(px). 휠 한 칸 deltaY 100 기준 20칸(약 2바퀴). 값을 바꾸면 속도가 조정됩니다.
const LINE_HEIGHT = 16; // deltaMode가 줄(1)일 때 한 줄을 px로 환산
const EASE = 0.12; // 목표 시간을 따라가는 비율 (작을수록 부드럽고 천천히 따라감)
const EPSILON = 0.001;

const video = document.querySelector(".scroll-video");
const progressText = document.querySelector(".progress-text");
const scrollStage = document.querySelector(".scroll-stage");

let progress = 0;
let displayTime = 0;
let isReady = false;
let rafId = null;
let lastTouchY = null;

function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}

function normalizeWheelDelta(event) {
    if (event.deltaMode === 1) {
        return event.deltaY * LINE_HEIGHT;
    }
    if (event.deltaMode === 2) {
        return event.deltaY * window.innerHeight;
    }
    return event.deltaY;
}

function animate() {
    const targetTime = clamp(progress * video.duration, 0, video.duration - EPSILON);
    displayTime += (targetTime - displayTime) * EASE;

    const reached = Math.abs(targetTime - displayTime) < EPSILON;
    if (reached) {
        displayTime = targetTime;
    }

    // 시킹 중에 새 시간을 설정하면 시킹이 깨지므로 건너뛰고, 끝난 뒤 다음 프레임에 다시 설정합니다
    if (!video.seeking) {
        video.currentTime = displayTime;
    }

    rafId = reached && !video.seeking ? null : requestAnimationFrame(animate);
}

function requestUpdate() {
    progressText.textContent = `${Math.round(progress * 100)}%`;
    // 진행률 100%에 도달하면 영상 스테이지를 천천히 페이드아웃해 아래 레이아웃을 드러냅니다 (CSS transition)
    scrollStage.classList.toggle("is-done", progress >= 1);
    if (rafId === null) {
        rafId = requestAnimationFrame(animate);
    }
}

// delta: 아래 방향이 양수 (휠 deltaY와 같은 부호)
function applyDelta(delta, event) {
    // 스크롤 제어는 스테이지가 화면 맨 위에 있고 영상이 준비된 상태에서만 동작합니다
    if (!isReady || window.scrollY > 0 || delta === 0) {
        return;
    }

    // 경계 밖으로 나가려는 방향이면 잠금을 풀고 일반 페이지 스크롤에 맡깁니다
    const isOutward = (progress <= 0 && delta < 0) || (progress >= 1 && delta > 0);
    if (isOutward) {
        return;
    }

    event.preventDefault();
    progress = clamp(progress + delta / SCROLL_DISTANCE, 0, 1);
    requestUpdate();
}

window.addEventListener("wheel", (event) => {
    applyDelta(normalizeWheelDelta(event), event);
}, { passive: false });

window.addEventListener("touchstart", (event) => {
    lastTouchY = event.touches[0].clientY;
}, { passive: true });

window.addEventListener("touchmove", (event) => {
    const currentY = event.touches[0].clientY;
    applyDelta(lastTouchY - currentY, event); // 손가락을 위로 올리면(아래로 스크롤) 양수
    lastTouchY = currentY;
}, { passive: false });

function onReady() {
    isReady = true;
    requestUpdate();
}

video.addEventListener("canplaythrough", onReady);
if (video.readyState >= 4) {
    onReady();
}
