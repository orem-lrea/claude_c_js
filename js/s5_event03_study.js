// CSS 선택자로만 DOM 요소를 선택합니다.
const video = document.querySelector(".stage-video");
const houses = [...document.querySelectorAll(".house")];
const shelves = document.querySelectorAll(".shelf");
const addButtons = document.querySelectorAll(".add-btn");
const cart = document.querySelector(".cart");

/* ---------- 집 고르기 ---------- */

// 직접 고른 뒤에는 스크롤이 선택을 바꾸지 않습니다.
let isPicked = false;

function selectHouse(house) {
    houses.forEach(function (item) {
        const isSelected = item === house;
        item.setAttribute("aria-selected", String(isSelected));
        item.tabIndex = isSelected ? 0 : -1;
    });

    shelves.forEach(function (shelf) {
        shelf.hidden = shelf.id !== house.getAttribute("aria-controls");
    });
}

houses.forEach(function (house, index) {
    house.addEventListener("click", function () {
        isPicked = true;
        selectHouse(house);
    });

    // 좌우 방향키로 옆집으로 이동합니다.
    house.addEventListener("keydown", function (event) {
        const direction = { ArrowRight: 1, ArrowLeft: -1 }[event.key];

        if (!direction) {
            return;
        }

        event.preventDefault();

        const nextHouse = houses[(index + direction + houses.length) % houses.length];
        isPicked = true;
        selectHouse(nextHouse);
        nextHouse.focus();
    });
});

/* ---------- 장바구니 ---------- */

const ADDED_LABEL_MS = 1400;

let cartCount = 0;
let cartTotal = 0;

addButtons.forEach(function (button) {
    let resetTimer = 0;

    button.addEventListener("click", function () {
        cartCount += 1;
        cartTotal += Number(button.dataset.price);
        cart.textContent = `장바구니 ${cartCount}개, ${cartTotal.toLocaleString("ko-KR")}원`;

        button.textContent = "담았어요";
        button.classList.add("is-added");

        clearTimeout(resetTimer);
        resetTimer = setTimeout(function () {
            button.textContent = "담기";
            button.classList.remove("is-added");
        }, ADDED_LABEL_MS);
    });
});

/* ---------- 스크롤 영상 (GSAP ScrollTrigger) ---------- */
// pin은 아래쪽 위치를 밀어내므로, 트리거는 화면에 나오는 순서대로 만듭니다.

gsap.registerPlugin(ScrollTrigger, Flip, ExpoScaleEase);

// 영상 전체를 넘기는 데 필요한 스크롤 거리(px)입니다. 키우면 느려지고, 줄이면 빨라집니다.
const SCROLL_DISTANCE = 3000;

// 마지막 프레임이 비지 않도록 영상 끝에서 남겨 두는 시간(초)입니다.
const END_OFFSET = 0.03;

// 진행률 0~1 (0: 첫 프레임, 1: 마지막 프레임)
const stageState = { progress: 0 };

function seekVideo() {
    // 시킹 중에는 새 시간을 넣지 않습니다. 끝나면 seeked 이벤트가 최신 위치로 다시 맞춥니다.
    if (video.seeking || !video.duration) {
        return;
    }

    const targetTime = stageState.progress * (video.duration - END_OFFSET);

    if (Math.abs(video.currentTime - targetTime) > 0.01) {
        video.currentTime = targetTime;
    }
}

video.addEventListener("loadedmetadata", seekVideo);
video.addEventListener("seeked", seekVideo);

gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
        trigger: ".stage",
        start: "top top",
        end: "+=" + SCROLL_DISTANCE,
        pin: true,
        scrub: 0.5,
    },
})
    .to(stageState, { progress: 1, duration: 0.9, onUpdate: seekVideo })
    .to(".stage-hint", { autoAlpha: 0, duration: 0.05 }, 0)
    .to({}, { duration: 0.1 }); // 불이 다 켜진 장면을 잠시 유지

/* ---------- 매장 영역 (GSAP ScrollTrigger) ---------- */
gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", function () {
    const village = document.querySelector(".village");
    const track = document.querySelector(".village-track");

    function getDistance() {
        return track.offsetWidth - document.documentElement.clientWidth;
    }

    village.classList.add("is-horizontal");

    // 세로로 스크롤한 만큼 마을이 왼쪽으로 지나갑니다.
    const trackTween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
            trigger: village,
            pin: ".village-view",
            start: "top top",
            end: () => "+=" + getDistance(),
            scrub: true,
            invalidateOnRefresh: true,
        },
    });

    // 화면 가운데를 지나는 집에 불을 켭니다.
    // onEnter는 빠르게 스크롤할 때 건너뛴 집에서도 실행되므로, onToggle로 지금 가운데 있는 집만 고릅니다.
    houses.forEach(function (house) {
        ScrollTrigger.create({
            trigger: house,
            containerAnimation: trackTween,
            start: "left center",
            end: "right center",
            onToggle: function (self) {
                if (self.isActive && !isPicked) {
                    selectHouse(house);
                }
            },
        });
    });

    // 키보드로 화면 밖의 집에 포커스하면, 그 집이 가운데 오는 위치로 스크롤합니다.
    function showFocusedHouse(event) {
        if (!event.target.matches(":focus-visible")) {
            return;
        }

        const houseRect = event.target.getBoundingClientRect();
        const houseCenter = houseRect.left + houseRect.width / 2 - track.getBoundingClientRect().left;
        const offset = gsap.utils.clamp(0, getDistance(), houseCenter - document.documentElement.clientWidth / 2);
        window.scrollTo(0, trackTween.scrollTrigger.start + offset);
    }

    track.addEventListener("focusin", showFocusedHouse);

    // 선반: 화면에 들어오면 상품이 차례로 올라옵니다. 숨은 선반도 함께 끝내 두어 집을 바꾸면 바로 보입니다.
    shelves.forEach(function (shelf) {
        gsap.from(shelf.querySelectorAll(".product"), {
            y: 80,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out",
            stagger: 0.15,
            scrollTrigger: {
                trigger: ".shelves",
                start: "top 75%",
                toggleActions: "play none none reverse",
            },
        });
    });

    // 선물 상자: 스크롤한 만큼 올라옵니다.
    gsap.utils.toArray(".gift").forEach(function (gift) {
        gsap.from(gift, {
            y: 160,
            opacity: 0,
            ease: "none",
            scrollTrigger: {
                trigger: gift,
                start: "top bottom",
                end: "top 55%",
                scrub: 0.5,
            },
        });
    });

    // 매장 안내: 한 줄씩 나타납니다.
    gsap.from(".visit-row", {
        y: 40,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        scrollTrigger: {
            trigger: ".visit-info",
            start: "top 85%",
            toggleActions: "play none none reverse",
        },
    });

    // 벤토 갤러리: 지금 배치에서 is-final 배치로 커지는 움직임을 Flip으로 만들어 스크롤에 연결합니다.
    const gallery = document.querySelector(".gallery");
    const galleryItems = gallery.querySelectorAll(".gallery-item");
    let galleryContext;
    let galleryWidth;

    function createGallery() {
        // 휴대폰에서 주소창이 접히며 생기는 resize는 무시합니다.
        if (ScrollTrigger.isTouch === 1 && window.innerWidth === galleryWidth) {
            return;
        }

        galleryWidth = window.innerWidth;
        galleryContext?.revert();

        galleryContext = gsap.context(function () {
            gallery.classList.add("is-final");
            const finalState = Flip.getState(galleryItems);
            gallery.classList.remove("is-final");

            gsap.timeline({
                scrollTrigger: {
                    trigger: ".gallery-wrap",
                    start: "top top",
                    end: "+=100%",
                    pin: true,
                    scrub: true,
                },
            }).add(Flip.to(finalState, { simple: true, ease: "expoScale(1, 5)" }));

            return () => gsap.set(galleryItems, { clearProps: "all" });
        });
    }

    createGallery();
    window.addEventListener("resize", createGallery);

    // 선반 높이는 고른 집에 따라 달라지므로, 바뀌면 아래쪽 트리거 위치를 다시 계산합니다.
    // refresh(true): 스크롤이 멈춘 뒤에 실행합니다.
    const shelvesObserver = new ResizeObserver(() => ScrollTrigger.refresh(true));
    shelvesObserver.observe(document.querySelector(".shelves"));

    return function () {
        window.removeEventListener("resize", createGallery);
        galleryContext.revert();
        shelvesObserver.disconnect();
        track.removeEventListener("focusin", showFocusedHouse);
        village.classList.remove("is-horizontal");
    };
});
