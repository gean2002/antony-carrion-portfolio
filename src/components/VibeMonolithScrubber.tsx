import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

const TOTAL_FRAMES = 60;
const KEYFRAME_INDICES = [0, 9, 19, 29, 39, 49, 59];

function padFrame(index: number): string {
  return String(index + 1).padStart(4, '0');
}

function getBeatIndex(progress: number): number {
  if (progress < 0.36) return 0;
  if (progress < 0.68) return 1;
  return 2;
}

/**
 * Draws the procedural architectural monolith fallback on canvas at 60fps:
 * layered obsidian glass slabs + #FF4500 / #F4F3EE kinetic light planes opening in 3D perspective.
 */
function renderProceduralMonolith(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  progress: number
) {
  ctx.clearRect(0, 0, width, height);

  // Subtle radial backdrop depth
  const cx = width * (width >= 1024 ? 0.64 : 0.5);
  const cy = height * 0.5;
  const grad = ctx.createRadialGradient(cx, cy, 20, cx, cy, Math.max(width, height) * 0.65);
  grad.addColorStop(0, 'rgba(255, 69, 0, 0.11)');
  grad.addColorStop(0.45, 'rgba(24, 24, 28, 0.35)');
  grad.addColorStop(1, '#0A0A0C');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Subtle architectural grid lines
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
  ctx.lineWidth = 1;
  const step = Math.max(48, Math.round(Math.min(width, height) / 10));
  ctx.beginPath();
  for (let x = (cx % step) - step; x < width; x += step) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
  }
  for (let y = (cy % step) - step; y < height; y += step) {
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
  }
  ctx.stroke();

  const scaleBase = Math.min(width, height) * 0.42;
  const slabs = 5;
  const spread = 0.25 + progress * 1.15;
  const tiltAngle = -0.35 + progress * 0.72;

  // Signal Orange kinetic horizon beam
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(tiltAngle * 0.35);
  const beamWidth = scaleBase * (1.5 + progress * 0.9);
  const beamGrad = ctx.createLinearGradient(-beamWidth, 0, beamWidth, 0);
  beamGrad.addColorStop(0, 'rgba(255, 69, 0, 0)');
  beamGrad.addColorStop(0.5, 'rgba(255, 69, 0, 0.85)');
  beamGrad.addColorStop(1, 'rgba(255, 69, 0, 0)');
  ctx.strokeStyle = beamGrad;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-beamWidth, 0);
  ctx.lineTo(beamWidth, 0);
  ctx.stroke();
  ctx.restore();

  // Draw 5 obsidian monolith glass plates opening along perspective axis
  for (let i = 0; i < slabs; i++) {
    const norm = i - (slabs - 1) / 2;
    const depthScale = 1 - Math.abs(norm) * 0.09 + progress * 0.08;
    const offsetX = norm * scaleBase * 0.26 * spread;
    const offsetY = norm * scaleBase * 0.14 * (1.2 - progress * 0.5);
    const skew = Math.sin(tiltAngle + norm * 0.22) * 0.26;
    const w = scaleBase * 0.78 * depthScale;
    const h = scaleBase * 1.12 * depthScale;

    ctx.save();
    ctx.translate(cx + offsetX, cy + offsetY);
    ctx.transform(1, skew, -skew * 0.35, 1, 0, 0);

    // Obsidian glass plate fill
    const plateGrad = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
    plateGrad.addColorStop(0, 'rgba(26, 26, 32, 0.72)');
    plateGrad.addColorStop(0.5, 'rgba(10, 10, 12, 0.88)');
    plateGrad.addColorStop(1, 'rgba(18, 18, 22, 0.68)');
    ctx.fillStyle = plateGrad;
    ctx.fillRect(-w / 2, -h / 2, w, h);

    // Specular architectural hairline border
    const isCenter = i === Math.floor(slabs / 2);
    ctx.strokeStyle = isCenter
      ? 'rgba(255, 69, 0, 0.72)'
      : 'rgba(244, 243, 238, 0.22)';
    ctx.lineWidth = isCenter ? 1.5 : 1;
    ctx.strokeRect(-w / 2, -h / 2, w, h);

    // Inner light trace
    ctx.strokeStyle = isCenter
      ? 'rgba(244, 243, 238, 0.45)'
      : 'rgba(255, 255, 255, 0.06)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-w / 2 + 14, -h / 2 + 14);
    ctx.lineTo(w / 2 - 14, -h / 2 + 14);
    ctx.stroke();

    ctx.restore();
  }
}

function drawBitmapContainCover(
  ctx: CanvasRenderingContext2D,
  bitmap: ImageBitmap,
  width: number,
  height: number
) {
  ctx.fillStyle = '#0A0A0C';
  ctx.fillRect(0, 0, width, height);
  const scale = Math.max(width / bitmap.width, height / bitmap.height);
  const drawW = bitmap.width * scale;
  const drawH = bitmap.height * scale;
  // On wide desktop screens, offset slightly right so the monolith sits cleanly beside the left beat copy
  const desktopShift = width >= 1024 ? width * 0.14 : 0;
  const dx = (width - drawW) * 0.5 + desktopShift;
  const dy = (height - drawH) * 0.5;
  ctx.drawImage(bitmap, dx, dy, drawW, drawH);

  // Seamless left edge blend when shifted on desktop
  if (desktopShift > 0) {
    const fadeW = Math.min(width * 0.35, dx + 140);
    const fade = ctx.createLinearGradient(0, 0, fadeW, 0);
    fade.addColorStop(0, '#0A0A0C');
    fade.addColorStop(0.65, 'rgba(10, 10, 12, 0.85)');
    fade.addColorStop(1, 'rgba(10, 10, 12, 0)');
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, fadeW, height);
  }
}

export const VibeMonolithScrubber: React.FC = () => {
  const { content } = useLanguage();
  const containerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const framesRef = useRef<(ImageBitmap | null)[]>(new Array(TOTAL_FRAMES).fill(null));
  const framesAvailableRef = useRef<boolean>(false);
  const loadedCountRef = useRef<number>(0);
  const requestRedrawRef = useRef<(() => void) | null>(null);
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const [activeBeat, setActiveBeat] = useState(0);
  const activeBeatRef = useRef(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Progressive WebP frame preloading (only activates bitmap mode if real image frames exist)
  useEffect(() => {
    let cancelled = false;
    const isMobile = window.innerWidth < 768;
    const folder = isMobile ? '/frames/monolith-mobile' : '/frames/monolith';

    const fetchFrame = async (idx: number): Promise<ImageBitmap | null> => {
      try {
        const url = `${folder}/frame-${padFrame(idx)}.webp`;
        const res = await fetch(url, { cache: 'force-cache' });
        const contentType = res.headers.get('content-type') || '';
        if (!res.ok || !contentType.startsWith('image/')) {
          return null;
        }
        const blob = await res.blob();
        const bitmap = await createImageBitmap(blob);
        return bitmap;
      } catch {
        return null;
      }
    };

    const scheduleIdle = (cb: () => void) => {
      if ('requestIdleCallback' in window) {
        (window as unknown as { requestIdleCallback: (fn: () => void) => void }).requestIdleCallback(cb);
      } else {
        setTimeout(cb, 120);
      }
    };

    const initFrames = async () => {
      const first = await fetchFrame(0);
      if (cancelled || !first) return;
      framesRef.current[0] = first;
      framesAvailableRef.current = true;
      loadedCountRef.current = 1;
      if (canvasRef.current) {
        canvasRef.current.dataset.mode = 'frames';
        canvasRef.current.dataset.loadedCount = '1';
      }
      requestRedrawRef.current?.();

      // Keyframes first
      await Promise.all(
        KEYFRAME_INDICES.slice(1).map(async (idx) => {
          const bmp = await fetchFrame(idx);
          if (!cancelled && bmp && !framesRef.current[idx]) {
            framesRef.current[idx] = bmp;
            loadedCountRef.current += 1;
          }
        })
      );
      if (!cancelled && canvasRef.current) {
        canvasRef.current.dataset.loadedCount = String(loadedCountRef.current);
      }
      requestRedrawRef.current?.();

      // Fill remaining frames lazily during idle periods
      let cursor = 1;
      const fillNextBatch = () => {
        if (cancelled) return;
        const batch: number[] = [];
        while (cursor < TOTAL_FRAMES && batch.length < 8) {
          if (!framesRef.current[cursor]) batch.push(cursor);
          cursor++;
        }
        if (batch.length === 0) return;
        Promise.all(
          batch.map(async (idx) => {
            const bmp = await fetchFrame(idx);
            if (!cancelled && bmp && !framesRef.current[idx]) {
              framesRef.current[idx] = bmp;
              loadedCountRef.current += 1;
            }
          })
        ).then(() => {
          if (!cancelled && canvasRef.current) {
            canvasRef.current.dataset.loadedCount = String(loadedCountRef.current);
          }
          requestRedrawRef.current?.();
          if (!cancelled && cursor < TOTAL_FRAMES) {
            scheduleIdle(fillNextBatch);
          }
        });
      };
      scheduleIdle(fillNextBatch);
    };

    initFrames();

    return () => {
      cancelled = true;
      framesRef.current.forEach((bmp) => bmp?.close?.());
      framesRef.current = new Array(TOTAL_FRAMES).fill(null);
    };
  }, []);

  // Scroll + lerp animation loop on <canvas>
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let cssWidth = canvas.clientWidth;
    let cssHeight = canvas.clientHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cssWidth = canvas.clientWidth;
      cssHeight = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(cssWidth * dpr));
      canvas.height = Math.max(1, Math.floor(cssHeight * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawAtProgress(currentProgressRef.current);
    };

    const drawAtProgress = (progress: number) => {
      if (framesAvailableRef.current) {
        const targetIdx = Math.min(
          TOTAL_FRAMES - 1,
          Math.max(0, Math.round(progress * (TOTAL_FRAMES - 1)))
        );
        let bmp = framesRef.current[targetIdx];
        if (!bmp) {
          // Nearest loaded frame fallback
          for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
            if (framesRef.current[targetIdx - offset]) {
              bmp = framesRef.current[targetIdx - offset];
              break;
            }
            if (framesRef.current[targetIdx + offset]) {
              bmp = framesRef.current[targetIdx + offset];
              break;
            }
          }
        }
        if (bmp) {
          canvas.dataset.activeFrame = String(targetIdx + 1);
          drawBitmapContainCover(ctx, bmp, cssWidth, cssHeight);
          return;
        }
      }
      renderProceduralMonolith(ctx, cssWidth, cssHeight, progress);
    };

    requestRedrawRef.current = () => drawAtProgress(currentProgressRef.current);

    const tick = () => {
      const target = targetProgressRef.current;
      const current = currentProgressRef.current;
      const next = current + (target - current) * 0.12;
      currentProgressRef.current = next;

      drawAtProgress(next);

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.max(0.02, next)})`;
      }

      const nextBeat = getBeatIndex(next);
      if (nextBeat !== activeBeatRef.current) {
        activeBeatRef.current = nextBeat;
        setActiveBeat(nextBeat);
      }

      if (Math.abs(target - next) > 0.0008) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        currentProgressRef.current = target;
        drawAtProgress(target);
        rafRef.current = null;
      }
    };

    const onScroll = () => {
      const rect = container.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const raw = Math.min(1, Math.max(0, -rect.top / scrollable));
      targetProgressRef.current = raw;

      if (reducedMotion) {
        currentProgressRef.current = raw;
        drawAtProgress(raw);
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${Math.max(0.02, raw)})`;
        }
        const nextBeat = getBeatIndex(raw);
        if (nextBeat !== activeBeatRef.current) {
          activeBeatRef.current = nextBeat;
          setActiveBeat(nextBeat);
        }
        return;
      }

      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    resize();
    onScroll();

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      requestRedrawRef.current = null;
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [reducedMotion]);

  const beats = content.scrubber.beats;

  if (reducedMotion) {
    return (
      <section
        aria-label={content.scrubber.label}
        className="bg-[#0A0A0C] text-[#F4F3EE] border-t border-white/10 py-20 sm:py-24"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="font-mono-tech text-xs text-[#FF632B] tracking-[0.08em] uppercase mb-8">
            {content.scrubber.label}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-white/10 pt-8">
            {beats.map((beat) => (
              <div key={beat.index} className="space-y-3">
                <div className="font-mono-tech text-xs text-[#8E8E93]">{beat.kicker}</div>
                <h2 className="font-display font-bold text-xl sm:text-2xl tracking-[-0.02em] text-[#F4F3EE]">
                  {beat.title}
                </h2>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">{beat.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      aria-label={content.scrubber.label}
      className="relative h-[240vh] bg-[#0A0A0C] text-[#F4F3EE] border-t border-white/10"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col justify-between">
        {/* Full-bleed 60fps Canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full block pointer-events-none"
        />

        {/* Subtle legibility gradient on the text column */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A0A0C]/90 via-[#0A0A0C]/55 to-transparent pointer-events-none"
        />

        {/* Top bar metadata */}
        <div className="relative z-10 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-10 pt-24 sm:pt-28 flex items-center justify-between">
          <span className="font-mono-tech text-xs tracking-[0.08em] text-[#8E8E93] uppercase">
            {content.scrubber.label}
          </span>
          <span className="font-mono-tech text-xs text-[#F4F3EE]">
            0{activeBeat + 1} / 03
          </span>
        </div>

        {/* Synchronized Beats Overlay */}
        <div className="relative z-10 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-10 my-auto">
          <div className="max-w-xl relative min-h-[220px] sm:min-h-[240px]">
            {beats.map((beat, idx) => {
              const isActive = activeBeat === idx;
              return (
                <div
                  key={beat.index}
                  aria-hidden={!isActive}
                  style={{
                    transition: 'opacity 360ms cubic-bezier(0.23, 1, 0.32, 1), transform 360ms cubic-bezier(0.23, 1, 0.32, 1)',
                  }}
                  className={`absolute inset-0 flex flex-col justify-center ${
                    isActive
                      ? 'opacity-100 translate-y-0 pointer-events-auto'
                      : 'opacity-0 translate-y-4 pointer-events-none'
                  }`}
                >
                  <div className="font-mono-tech text-xs tracking-[0.06em] text-[#FF632B] uppercase mb-3">
                    {beat.kicker}
                  </div>
                  <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] leading-[1.04] text-[#F4F3EE]">
                    {beat.title}
                  </h2>
                  <p className="mt-4 text-sm sm:text-base text-[#A1A1AA] leading-relaxed max-w-md">
                    {beat.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Hairline Progress & Beat Indicators */}
        <div className="relative z-10 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-10 pb-8 sm:pb-10">
          <div className="hidden sm:grid grid-cols-3 gap-4 mb-3">
            {beats.map((beat, idx) => (
              <div
                key={beat.index}
                className={`font-mono-tech text-[11px] truncate transition-colors duration-200 ${
                  activeBeat === idx ? 'text-[#F4F3EE]' : 'text-[#8E8E93]'
                }`}
              >
                {beat.kicker}
              </div>
            ))}
          </div>
          <div className="grid sm:hidden grid-cols-3 gap-4 mb-2.5 pr-16">
            {beats.map((beat, idx) => (
              <div
                key={beat.index}
                className={`font-mono-tech text-[11px] transition-colors duration-200 ${
                  activeBeat === idx ? 'text-[#F4F3EE]' : 'text-[#8E8E93]'
                }`}
              >
                0{idx + 1}
              </div>
            ))}
          </div>
          <div className="h-[2px] w-full bg-white/10 overflow-hidden">
            <div
              ref={progressBarRef}
              style={{ transformOrigin: '0% 50%', transform: 'scaleX(0.02)' }}
              className="h-full w-full bg-[#FF4500]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
