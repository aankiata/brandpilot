"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { campaignPhotos, campaignStatement } from "@/lib/content";
import ThreeImageStage from "@/components/ThreeImageStage";
import { useMagneticInteraction } from "@/components/AnimationHooks";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const details = [
  {
    label: "The upright star",
    src: "/assets/images/08-Hood-star-detail.jpg",
    alt: "Upright Mercedes star above the sculpted bonnet",
    note: "The upright Mercedes star gives the bonnet a clear, formal focal point.",
  },
  {
    label: "The Maybach crest",
    src: "/assets/images/09-Maybach-emblem-detail.jpg",
    alt: "Maybach crest set into the rear roof pillar",
    note: "A small Maybach crest is set into the rear roof pillar.",
  },
  {
    label: "The rear light band",
    src: "/assets/images/02-Rear-light-signature.jpg",
    alt: "Rear of the SUV with its continuous red light band",
    note: "A continuous red light band spans the rear of the vehicle.",
  },
  {
    label: "The cabin glow",
    src: "/assets/images/13-Ambient-cabin-detail.jpg",
    alt: "Warm ambient lighting across the cabin dashboard",
    note: "Warm ambient illumination softens the dark cabin materials.",
  },
];

const hotspotNotes = [
  "The upright hood star and black-panel front with vertical brightwork are described in Mercedes-Benz's published EQS SUV model material.",
  "The close framing shows vertical brightwork within the black-panel grille.",
  "The visible headlamp joins the front's broad, dark panel treatment.",
];

export default function CinematicStory() {
  const rootRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef({ value: 0 });
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const [chapter, setChapter] = useState(0);
  const [detailOpen, setDetailOpen] = useState(false);
  const [hotspot, setHotspot] = useState<number | null>(null);
  const [detail, setDetail] = useState(0);
  const [motionMode, setMotionMode] = useState(() => ({
    desktop: typeof window !== "undefined" && window.matchMedia("(min-width: 761px)").matches,
    reduced: typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  }));
  const magnetic = useMagneticInteraction();

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 761px)");
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotionMode({ desktop: desktopQuery.matches, reduced: reducedQuery.matches });
    desktopQuery.addEventListener("change", update);
    reducedQuery.addEventListener("change", update);
    update();
    return () => {
      desktopQuery.removeEventListener("change", update);
      reducedQuery.removeEventListener("change", update);
    };
  }, []);

  useGSAP(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage) return;

    const frames = gsap.utils.toArray<HTMLElement>(".cinema-frame", root);
    const copies = gsap.utils.toArray<HTMLElement>(".cinema-copy-frame", root);
    const photoImages = frames.map((frame) => frame.querySelector("img")).filter((image): image is HTMLImageElement => Boolean(image));
    const copyIndex = root.querySelector<HTMLElement>(".cinema-copy");
    const progressLine = root.querySelector<HTMLElement>(".cinema-progress-fill");
    const detailRail = root.querySelector<HTMLElement>(".detail-rail");
    const detailWindow = root.querySelector<HTMLElement>(".detail-window");
    if (!frames.length || !copies.length || !copyIndex || !progressLine) return;

    {
        const desktop = motionMode.desktop && !motionMode.reduced;
        const reduced = motionMode.reduced;
        const introDuration = reduced ? 0.04 : 0.82;
        const transitionDuration = reduced ? 0.1 : 0.88;
        let detailWasOpen = false;
        let lastDetailIndex = 0;

        gsap.set(frames, { autoAlpha: 0 });
        gsap.set(copies, { autoAlpha: 0, y: reduced ? 0 : 20 });
        gsap.set(frames[0], { autoAlpha: 1 });
        gsap.set(copies[0], { autoAlpha: 1, y: 0 });
        stage.dataset.chapter = "0";
        photoImages.forEach((image, index) => {
          gsap.set(image, { scale: reduced ? 1 : index === 0 ? 1.065 : 1.035, xPercent: 0, yPercent: 0 });
        });
        progressRef.current.value = 0;

        const timeline = gsap.timeline({ defaults: { ease: "power2.inOut" } });
        timelineRef.current = timeline;
        timeline.eventCallback("onUpdate", () => {
          const time = timeline.time();
          const chapterStarts = [0, 1, 2, 4, 5, 6];
          let nextChapter = 0;
          for (let index = 1; index < chapterStarts.length; index += 1) {
            if (time >= chapterStarts[index]) nextChapter = index;
          }
          if (nextChapter !== Number(copyIndex.dataset.chapter)) {
            copyIndex.dataset.chapter = String(nextChapter);
            stage.dataset.chapter = String(nextChapter);
            setChapter(nextChapter);
          }
          const isDetailOpen = time >= 2.86 && time < 3.98;
          if (detailWasOpen !== isDetailOpen) {
            detailWasOpen = isDetailOpen;
            setDetailOpen(isDetailOpen);
          }
          const detailProgress = Math.max(0, Math.min(1, (time - 3.08) / 0.74));
          const nextDetail = Math.min(details.length - 1, Math.floor(detailProgress * details.length));
          if (lastDetailIndex !== nextDetail) {
            lastDetailIndex = nextDetail;
            setDetail(nextDetail);
          }
          const chapterFraction = Math.max(0, Math.min(1, time / 7));
          progressLine.style.transform = `scaleX(${chapterFraction})`;
        });
        timeline.addLabel("chapter-01", 0);
        timeline.fromTo(
          photoImages[0],
          { clipPath: reduced ? "inset(0%)" : "inset(9% 5% 9% 5%)", scale: reduced ? 1 : 1.065, filter: "brightness(.57)" },
          { clipPath: "inset(0%)", scale: 1, filter: "brightness(.77)", duration: introDuration, ease: "power3.out" },
          0,
        );
        timeline.fromTo(
          copies[0],
          { autoAlpha: 0, y: reduced ? 0 : 25 },
          { autoAlpha: 1, y: 0, duration: introDuration, ease: "power3.out" },
          0.06,
        );

        for (let index = 1; index < campaignPhotos.length; index += 1) {
          const at = [0, 1, 2, 4, 5, 6][index];
          timeline.addLabel(`chapter-0${index + 1}`, at);
          timeline.fromTo(
            frames[index],
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: transitionDuration, ease: "power2.inOut" },
            at,
          );
          timeline.fromTo(
            photoImages[index],
            { scale: reduced ? 1 : 1.055, xPercent: reduced ? 0 : index % 2 ? 1.1 : -0.8, filter: "brightness(.55)" },
            { scale: reduced ? 1 : 1, xPercent: 0, filter: index === campaignPhotos.length - 1 ? "brightness(1)" : "brightness(.77)", duration: transitionDuration },
            at,
          );
          timeline.to(frames[index - 1], { autoAlpha: 0, duration: transitionDuration }, at);
          timeline.to(photoImages[index - 1], { scale: reduced ? 1 : 1.035, duration: transitionDuration }, at);
          timeline.fromTo(
            copies[index],
            { autoAlpha: 0, y: reduced ? 0 : 23 },
            { autoAlpha: 1, y: 0, duration: transitionDuration, ease: "power3.out" },
            at,
          );
          timeline.to(copies[index - 1], { autoAlpha: 0, y: reduced ? 0 : -18, duration: transitionDuration }, at);
          timeline.to(progressRef.current, { value: index / (campaignPhotos.length - 1), duration: transitionDuration, ease: "power2.inOut" }, at);
        }

        if (detailRail && detailWindow) {
          timeline.fromTo(detailWindow, { autoAlpha: 0, y: reduced ? 0 : 12 }, { autoAlpha: 1, y: 0, duration: reduced ? 0.08 : 0.22 }, 2.84);
          timeline.to(detailWindow, { autoAlpha: 0, y: reduced ? 0 : -8, duration: reduced ? 0.08 : 0.18 }, 3.82);
          if (!reduced) {
            timeline.to(detailRail, {
              x: () => -Math.max(0, detailRail.scrollWidth - (detailWindow?.clientWidth ?? 0)),
              duration: 0.74,
              ease: "none",
            }, 3.08);
          }
        }

        if (!reduced) {
          const images = photoImages.slice(1);
          timeline.to(images, { yPercent: -1.5, duration: 1.3, stagger: 0.35, ease: "none" }, 0.2);
          timeline.to(stage, { backgroundColor: "#171717", duration: 1.2, ease: "none" }, 4.7);
        }
        timeline.to({}, { duration: 1 }, 6);

        const refresh = () => ScrollTrigger.refresh();
        const refreshFrame = requestAnimationFrame(refresh);
        ScrollTrigger.create({
          animation: timeline,
          trigger: root,
          pin: desktop ? root : false,
          start: "top top",
          end: () => desktop ? `+=${Math.round(window.innerHeight * 7)}` : "bottom bottom",
          scrub: reduced ? true : 0.85,
          anticipatePin: desktop ? 1 : 0,
          invalidateOnRefresh: true,
          fastScrollEnd: true,
        });
        return () => {
          cancelAnimationFrame(refreshFrame);
          timelineRef.current = null;
        };
    }
  }, { scope: rootRef, dependencies: [motionMode.desktop, motionMode.reduced], revertOnUpdate: true });

  const goToChapter = useCallback((index: number) => {
    const timeline = timelineRef.current;
    const root = rootRef.current;
    if (!timeline || !root) return;
    const label = `chapter-0${index + 1}`;
    const trigger = timeline.scrollTrigger;
    if (!trigger) return;
    const target = trigger.labelToScroll(label);
    window.scrollTo({
      top: target,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }, []);

  return (
    <section ref={rootRef} id="campaign-story" className="cinema-story" aria-label="The Quiet Arrival, six chapters">
      <div ref={stageRef} className="cinema-stage">
        <div className="cinema-photographs" aria-label="Campaign photography">
          {campaignPhotos.map((photo, index) => (
            <figure className="cinema-frame" key={photo.src} aria-hidden={index !== chapter}>
              {index === 2 ? (
                <picture>
                  <source media="(max-width: 760px)" srcSet="/assets/images/08-Hood-star-detail.jpg" />
                  <img src={photo.src} alt="Close view of the Mercedes star and Maybach EQS front design" fetchPriority="auto" />
                </picture>
              ) : (
                <img src={photo.src} alt={photo.alt} fetchPriority={index === 0 ? "high" : "auto"} />
              )}
            </figure>
          ))}
        </div>
        <ThreeImageStage scenes={campaignPhotos} progressRef={progressRef} className="cinema-shader" />

        <div className="cinema-topline" aria-hidden="true">
          <span>Mercedes-Maybach EQS SUV</span>
          <span>01—06 / A quiet arrival</span>
        </div>

        <div className="cinema-copy" aria-live="polite" aria-atomic="true">
          {campaignPhotos.map((scene, index) => (
            <div className={`cinema-copy-frame chapter-copy chapter-copy-${index + 1}`} key={scene.label} aria-hidden={index !== chapter}>
              <span className="cinema-eyebrow"><i aria-hidden="true" />{scene.label}</span>
              <h1 className="cinema-title">{scene.title}</h1>
              {index === 0 && <p className="cinema-description">A quieter kind of presence. A little more room for what matters.</p>}
              {index === 1 && <p className="cinema-description">As the landscape opens, the pace begins to feel like your own.</p>}
              {index === 2 && <p className="cinema-description">Presence lives in the details, considered and unmistakably composed.</p>}
              {index === 3 && <p className="cinema-description">A cabin made for the moments between where you are and where you are going.</p>}
              {index === 4 && <p className="cinema-description">The world can wait a moment longer.</p>}
              {index === 5 && (
                <>
                  <p className="cinema-statement">{campaignStatement}</p>
                  <a className="cinema-cta" href="/workspace" {...magnetic}>
                    Explore BRANDPILOT <span aria-hidden="true">↗</span>
                  </a>
                </>
              )}
            </div>
          ))}
        </div>

        <div className={`detail-exploration${detailOpen ? " is-active" : ""}`}>
          <div className="detail-hotspots" aria-label="Explore verified vehicle details">
            {[
              { label: "Hood star", number: "01", className: "hotspot-star" },
              { label: "Vertical grille brightwork", number: "02", className: "hotspot-grille" },
              { label: "Headlamp", number: "03", className: "hotspot-lamp" },
            ].map((item, index) => (
              <button
                className={`detail-hotspot ${item.className}${hotspot === index ? " selected" : ""}`}
                key={item.number}
                type="button"
                aria-label={`Show detail ${item.number}: ${item.label}`}
                aria-pressed={hotspot === index}
                onClick={() => setHotspot(hotspot === index ? null : index)}
              >
                <span>{item.number}</span>
              </button>
            ))}
            {hotspot !== null && <p className="hotspot-note" role="status">{hotspotNotes[hotspot]}</p>}
          </div>

          <div className="detail-window" aria-label="A moving study of exterior and cabin details">
            <div className="detail-rail">
              {details.map((item, index) => (
                <button
                  type="button"
                  className={`detail-card${detail === index ? " is-selected" : ""}`}
                  key={item.src}
                  aria-pressed={detail === index}
                  onClick={() => setDetail(index)}
                >
                  <img src={item.src} alt={item.alt} loading="lazy" />
                  <span><small>0{index + 1}</small>{item.label}</span>
                </button>
              ))}
            </div>
            <p className="detail-caption" aria-live="polite">{details[detail].note}</p>
          </div>
        </div>

        <div className="cinema-index" aria-label={`Chapter ${String(chapter + 1).padStart(2, "0")} of 06`}>
          <div className="cinema-index-copy"><strong>{String(chapter + 1).padStart(2, "0")}</strong><span>/ 06</span></div>
          <div className="cinema-progress" aria-hidden="true"><span className="cinema-progress-fill" /></div>
          <nav className="cinema-chapters" aria-label="Campaign chapters">
            {campaignPhotos.map((scene, index) => (
              <button
                type="button"
                key={scene.label}
                className={`cinema-chapter${index === chapter ? " is-current" : ""}`}
                aria-label={`Go to chapter ${String(index + 1).padStart(2, "0")}: ${scene.label.split("· ")[1]}`}
                aria-current={index === chapter ? "step" : undefined}
                onClick={() => goToChapter(index)}
              >
                <span />
              </button>
            ))}
          </nav>
        </div>

        <p className="cinema-disclosure">Photographic sequence · separate genuine campaign stills</p>
        <div className="cinema-scroll-cue" aria-hidden="true"><span />Scroll to move through the story</div>
      </div>
    </section>
  );
}
