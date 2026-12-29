import { useCallback, useEffect, useRef } from 'react';

interface ScratchCardProps {
  /** Reveal percentage threshold (0..100) that triggers onThresholdReached */
  threshold?: number;
  onProgress?: (percent: number) => void;
  onThresholdReached: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}

/**
 * Interactive HTML5 Canvas scratch-to-reveal layer supporting mouse, touch,
 * and pointer events with DPR scaling and throttled progress detection.
 */
export function ScratchCard({
  threshold = 40,
  onProgress,
  onThresholdReached,
  disabled = false,
  children,
}: ScratchCardProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const completedRef = useRef(false);
  const strokeCountRef = useRef(0);
  const sizeRef = useRef({ width: 0, height: 0 });
  const initializedRef = useRef(false);

  const paintScratchCoat = useCallback((ctx: CanvasRenderingContext2D, width: number, height: number) => {
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, width, height);

    // Soft rose-gold antique foil gradient inspired by physical wedding scratch cards
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#E3CEB0');
    grad.addColorStop(0.28, '#DFC4A6');
    grad.addColorStop(0.55, '#E9C8CB');
    grad.addColorStop(0.8, '#D7B992');
    grad.addColorStop(1, '#C5A46D');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle shimmer streaks & paper flecks for metallic gold-leaf feel
    for (let i = 0; i < 65; i++) {
      const rx = ((i * 73) % 100) / 100 * width;
      const ry = ((i * 41) % 100) / 100 * height;
      const r = 10 + (i % 6) * 14;
      const radial = ctx.createRadialGradient(rx, ry, 0, rx, ry, r);
      radial.addColorStop(0, i % 2 === 0 ? 'rgba(255, 253, 247, 0.24)' : 'rgba(112, 45, 64, 0.05)');
      radial.addColorStop(1, 'rgba(255, 253, 247, 0)');
      ctx.fillStyle = radial;
      ctx.beginPath();
      ctx.arc(rx, ry, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Fine diagonal woven foil sheen lines
    ctx.strokeStyle = 'rgba(255, 253, 247, 0.2)';
    ctx.lineWidth = 1;
    const step = 14;
    for (let x = -height; x < width + height; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + height * 0.5, height);
      ctx.stroke();
    }

    // Inner ornamental double border painted onto foil
    ctx.strokeStyle = 'rgba(112, 45, 64, 0.28)';
    ctx.lineWidth = 1.25;
    ctx.strokeRect(12, 12, width - 24, height - 24);
    ctx.strokeStyle = 'rgba(255, 253, 247, 0.55)';
    ctx.lineWidth = 0.85;
    ctx.strokeRect(18, 18, width - 36, height - 36);

    // Delicate center lotus emblem + scratch cue
    const cx = width / 2;
    const cy = height / 2;
    ctx.save();
    ctx.translate(cx, cy - 30);
    ctx.strokeStyle = 'rgba(112, 45, 64, 0.58)';
    ctx.fillStyle = 'rgba(255, 253, 247, 0.36)';
    ctx.lineWidth = 1.2;
    for (let a = -2; a <= 2; a++) {
      ctx.save();
      ctx.rotate(a * 0.32);
      ctx.beginPath();
      ctx.ellipse(0, -8, 6, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.fillStyle = '#5B2232';
    ctx.font = `600 ${Math.max(18, Math.min(24, width * 0.056))}px "Tiro Devanagari Hindi", "Noto Serif Devanagari", serif`;
    ctx.fillText('स्नेह आमंत्रण', cx, cy + 16);

    ctx.fillStyle = 'rgba(62, 39, 43, 0.85)';
    ctx.font = `500 ${Math.max(12, Math.min(14, width * 0.036))}px "Poppins", sans-serif`;
    ctx.fillText('Scratch here to reveal the invitation', cx, cy + 44);

    ctx.fillStyle = 'rgba(112, 45, 64, 0.65)';
    ctx.font = `400 ${Math.max(11, Math.min(12, width * 0.032))}px "Noto Serif Devanagari", serif`;
    ctx.fillText('उँगली या माउस से खुरचकर खोलें', cx, cy + 66);

    // Subtle sparkle diamond marks around text
    ctx.fillStyle = 'rgba(255, 253, 247, 0.72)';
    const pts = [
      [cx - width * 0.28, cy + 16],
      [cx + width * 0.28, cy + 16],
      [cx, cy - 58],
    ];
    pts.forEach(([px, py]) => {
      ctx.beginPath();
      ctx.moveTo(px, py - 5);
      ctx.lineTo(px + 3, py);
      ctx.lineTo(px, py + 5);
      ctx.lineTo(px - 3, py);
      ctx.closePath();
      ctx.fill();
    });
  }, []);

  const setupCanvas = useCallback(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas || completedRef.current) return;

    const rect = container.getBoundingClientRect();
    const width = Math.max(240, Math.round(rect.width));
    const height = Math.max(260, Math.round(rect.height));

    // Avoid resetting the canvas if size hasn't meaningfully changed (protects user's scratch progress!)
    if (
      initializedRef.current &&
      Math.abs(sizeRef.current.width - width) < 4 &&
      Math.abs(sizeRef.current.height - height) < 4
    ) {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    sizeRef.current = { width, height };
    initializedRef.current = true;
    paintScratchCoat(ctx, width, height);
  }, [paintScratchCoat]);

  useEffect(() => {
    setupCanvas();
    const observer = new ResizeObserver(() => {
      setupCanvas();
    });
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    return () => {
      observer.disconnect();
    };
  }, [setupCanvas]);

  const calculateClearedPercent = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || completedRef.current) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const { width, height } = canvas;
    if (width === 0 || height === 0) return;

    const imgData = ctx.getImageData(0, 0, width, height).data;
    // Sample every 16th pixel for fast, lag-free progress detection on mobile
    const stride = 4 * 16;
    let total = 0;
    let cleared = 0;
    for (let i = 3; i < imgData.length; i += stride) {
      total++;
      if (imgData[i] < 110) {
        cleared++;
      }
    }

    const percent = total > 0 ? Math.min(100, Math.round((cleared / total) * 100)) : 0;
    onProgress?.(percent);

    if (percent >= threshold && !completedRef.current) {
      completedRef.current = true;
      onThresholdReached();
    }
  }, [onProgress, onThresholdReached, threshold]);

  const getLocalPoint = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  };

  const scratchTo = (point: { x: number; y: number }) => {
    const canvas = canvasRef.current;
    if (!canvas || disabled || completedRef.current) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const brushSize = Math.max(30, Math.min(44, sizeRef.current.width * 0.11));

    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = brushSize;

    // Soft organic feathered outer erase stroke
    ctx.strokeStyle = 'rgba(0,0,0,0.94)';
    ctx.beginPath();
    if (lastPointRef.current) {
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(point.x, point.y);
    } else {
      ctx.moveTo(point.x - 0.1, point.y - 0.1);
      ctx.lineTo(point.x, point.y);
    }
    ctx.stroke();

    // Irregular inner coin-edge splatter dots for natural foil scratch texture
    ctx.fillStyle = 'rgba(0,0,0,0.65)';
    for (let i = 0; i < 3; i++) {
      const angle = (strokeCountRef.current + i * 2.1) * 1.7;
      const dist = brushSize * 0.42;
      ctx.beginPath();
      ctx.arc(point.x + Math.cos(angle) * dist, point.y + Math.sin(angle) * dist, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    lastPointRef.current = point;
    strokeCountRef.current += 1;

    if (strokeCountRef.current % 6 === 0) {
      calculateClearedPercent();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (disabled || completedRef.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pt = getLocalPoint(e.clientX, e.clientY);
    lastPointRef.current = pt;
    if (pt) {
      scratchTo(pt);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || disabled || completedRef.current) return;
    const pt = getLocalPoint(e.clientX, e.clientY);
    if (pt) {
      scratchTo(pt);
    }
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    calculateClearedPercent();
  };

  return (
    <div ref={containerRef} className="relative h-full w-full select-none overflow-hidden rounded-[2px]">
      {children}
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerUp}
        aria-label="Scratch this wedding card foil to reveal the invitation"
        role="img"
        className={`absolute inset-0 z-20 h-full w-full touch-none transition-opacity duration-700 ${
          disabled ? 'pointer-events-none opacity-0' : 'cursor-crosshair opacity-100'
        }`}
      />
    </div>
  );
}
