gsap.registerPlugin(ScrollTrigger);

/* 1. 진행률 바 */
gsap.from(".progress", {
    scaleX: 0,
    ease: "none",
    scrollTrigger: {
        start: 0,
        end: "max", // 페이지의 맨 끝
        scrub: 0.3, // 숫자를 넣으면 0.3초에 걸쳐 부드럽게 따라옵니다
    },
});

// matchMedia: 조건이 맞을 때만 실행하고, 조건이 바뀌면 안에서 만든 애니메이션을 자동으로 되돌립니다
// pin은 아래쪽 요소의 위치를 바꾸므로, 화면에 나오는 순서대로 만들어야 합니다
gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    /* 2. 고정 + 타임라인 + 스냅 */
    const [text1, text2, text3] = gsap.utils.toArray(".story-text");

    gsap.timeline({
        scrollTrigger: {
            trigger: ".story",
            start: "top top",
            end: "+=2000",
            pin: true,
            scrub: 1,
            snap: { snapTo: "labels", duration: 0.4 }, // 스크롤을 멈추면 가까운 라벨로 이동
        },
    })
        .addLabel("step1")
        .to(text1, { autoAlpha: 0, y: -40 }) // autoAlpha: opacity + visibility
        .to(".story-shape", { borderRadius: "12%" }, "<") // "<": 앞 동작과 동시에 시작
        .from(text2, { autoAlpha: 0, y: 40 })
        .addLabel("step2")
        .to(text2, { autoAlpha: 0, y: -40 })
        .to(".story-shape", { rotation: 225, scale: 1.5, backgroundColor: "#e2572b" }, "<")
        .from(text3, { autoAlpha: 0, y: 40 })
        .addLabel("step3");

    /* 3. 가로 스크롤 */
    const track = document.querySelector(".track");
    const getDistance = () => track.offsetWidth - document.documentElement.clientWidth;

    const horizontalTween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none", // containerAnimation을 쓰려면 반드시 "none"이어야 합니다
        scrollTrigger: {
            trigger: ".horizontal",
            start: "top top",
            end: () => "+=" + getDistance(),
            pin: true,
            scrub: true,
            invalidateOnRefresh: true, // 창 크기가 바뀌면 이동 거리를 다시 계산
        },
    });

    // 첫 패널은 처음부터 보이므로 제외합니다
    gsap.utils.toArray(".panel:not(:first-child)").forEach((panel) => {
        gsap.from(panel.querySelector(".panel-title"), {
            y: 80,
            opacity: 0,
            scrollTrigger: {
                trigger: panel,
                containerAnimation: horizontalTween, // 가로 이동을 기준으로 위치를 계산
                start: "left 60%", // 패널 왼쪽이 화면의 60% 지점에 닿을 때
                toggleActions: "play none none reverse", // 진입, 이탈, 재진입, 되돌아 나갈 때의 동작
            },
        });
    });

    /* 4. batch */
    gsap.set(".card", { y: 60, opacity: 0 });
    ScrollTrigger.batch(".card", {
        start: "top 85%",
        once: true, // 한 번만 실행
        onEnter: (cards) => gsap.to(cards, { y: 0, opacity: 1, stagger: 0.1 }),
    });
});
