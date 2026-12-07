import { useEffect, useRef, useState } from 'react';
import paper from 'paper/dist/paper-core';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { CIA_VECTOR_ICONS, CiaSlideMotionSpec } from '../../data/ciaMotionCatalog';

interface CiaPaperStageProps {
  spec: CiaSlideMotionSpec;
  compact?: boolean;
}

const CYCLE_DURATION = 16.0;
const W = 1280;
const H = 720;

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
const easeOutBack = (x: number) => {
  const t = clamp01(x);
  const c = 1.5;
  return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
};

interface ImportedIconNode {
  halo: paper.Path.Circle;
  paths: paper.Path[];
  x: number;
  y: number;
  titleText: paper.PointText;
  subText: paper.PointText;
  baseY: number;
}

export function CiaPaperStage({ spec, compact = false }: CiaPaperStageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [playing, setPlaying] = useState(true);
  const [timeSec, setTimeSec] = useState(0);

  const playingRef = useRef(playing);
  const timeRef = useRef(0);

  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  useEffect(() => {
    timeRef.current = 0;
    setTimeSec(0);
  }, [spec.itemCode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const scope = new paper.PaperScope();
    scope.setup(canvas);
    scope.view.viewSize = new scope.Size(W, H);

    const accent = new scope.Color(spec.accentHex);
    const secondary = new scope.Color(spec.secondaryHex);

    // Rich radial dark studio background
    new scope.Path.Rectangle({
      rectangle: [0, 0, W, H],
      fillColor: {
        gradient: {
          stops: ['#340b18', '#12060a'],
          radial: true,
        },
        origin: [W * 0.35, H * 0.35],
        destination: [W, H],
      },
    });

    // Subtle geometric blueprint grid
    const gridGroup = new scope.Group();
    for (let gx = 80; gx < W; gx += 80) {
      gridGroup.addChild(
        new scope.Path.Line({
          from: [gx, 0],
          to: [gx, H],
          strokeColor: new scope.Color(1, 1, 1, 0.045),
          strokeWidth: 1,
        })
      );
    }
    for (let gy = 80; gy < H; gy += 80) {
      gridGroup.addChild(
        new scope.Path.Line({
          from: [0, gy],
          to: [W, gy],
          strokeColor: new scope.Color(1, 1, 1, 0.045),
          strokeWidth: 1,
        })
      );
    }

    // Header vector typography
    new scope.PointText({
      point: [64, 82],
      content: `Slide ${String(spec.slideOrder).padStart(2, '0')} · ${spec.itemCode} · ${spec.paperTitle}`,
      fillColor: '#ffffff',
      fontFamily: 'Plus Jakarta Sans, Segoe UI, Arial, sans-serif',
      fontWeight: 'bold',
      fontSize: 34,
    });
    new scope.PointText({
      point: [66, 118],
      content: spec.subtitle,
      fillColor: '#F78CA0',
      fontFamily: 'Plus Jakarta Sans, Segoe UI, Arial, sans-serif',
      fontWeight: 'normal',
      fontSize: 20,
    });

    const importIconAt = (
      iconKey: keyof typeof CIA_VECTOR_ICONS,
      x: number,
      y: number,
      label: string,
      sub: string,
      scaleFactor = 4.2
    ): ImportedIconNode => {
      const halo = new scope.Path.Circle({
        center: [x, y],
        radius: 82,
        fillColor: new scope.Color(accent.red, accent.green, accent.blue, 0),
      });

      const rawSvg = CIA_VECTOR_ICONS[iconKey].replace(
        /^<svg[^>]*>/,
        '<svg xmlns="http://www.w3.org/2000/svg">'
      );
      const imported = scope.project.importSVG(rawSvg, {
        expandShapes: true,
        insert: false,
      });
      scope.project.activeLayer.addChild(imported);

      const paths = imported.getItems({
        class: scope.Path,
      }) as paper.Path[];

      paths.forEach((p) => {
        p.data.isDot = p.length < 8;
        p.data.origFill = p.fillColor ? p.fillColor.clone() : null;
      });
      imported.scale(scaleFactor, new scope.Point(12, 12));
      imported.translate(new scope.Point(x - 12, y - 12));
      paths.forEach((p) => {
        if (!p.data.isDot) {
          p.strokeColor = accent;
          p.strokeWidth = 7.5;
          p.strokeCap = 'round';
          p.strokeJoin = 'round';
          p.data.totalLength = Math.max(1, p.length);
        }
      });

      const titleText = new scope.PointText({
        point: [x, y + 98],
        content: label,
        justification: 'center',
        fillColor: '#ffffff',
        fontFamily: 'Plus Jakarta Sans, Segoe UI, Arial, sans-serif',
        fontWeight: 'bold',
        fontSize: 23,
      });
      const subText = new scope.PointText({
        point: [x, y + 126],
        content: sub,
        justification: 'center',
        fillColor: '#F78CA0',
        fontFamily: 'Plus Jakarta Sans, Segoe UI, Arial, sans-serif',
        fontWeight: 'normal',
        fontSize: 17,
      });

      return {
        halo,
        paths,
        x,
        y,
        titleText,
        subText,
        baseY: y,
      };
    };

    let renderSceneAt: (t: number) => void = () => {};

    if (spec.paperPreset === 'risk-wave-control') {
      // Multi-harmonic risk wave attenuated into the green appetite tolerance zone
      const midY = H * 0.57;
      const band = new scope.Path.Rectangle({
        rectangle: [0, midY - 46, W, 92],
        fillColor: new scope.Color(0.13, 0.77, 0.37, 0.14),
      });
      [midY - 46, midY + 46].forEach((ly) => {
        new scope.Path.Line({
          from: [0, ly],
          to: [W, ly],
          strokeColor: '#22C55E',
          strokeWidth: 2,
          dashArray: [14, 12],
          opacity: 0.75,
        });
      });

      const appetiteTxt = new scope.PointText({
        point: [W - 310, midY + 84],
        content: 'Zone d’appétence au risque',
        fillColor: '#22C55E',
        fontFamily: 'Plus Jakarta Sans, Segoe UI, Arial, sans-serif',
        fontWeight: 'bold',
        fontSize: 22,
      });
      void appetiteTxt;

      const N = 100;
      const waves = [
        { color: spec.accentHex, opacity: 0.48, width: 4.5, ph: 0, f: 0.011, s: 1.1, k: 0.72 },
        { color: spec.secondaryHex, opacity: 0.75, width: 5.5, ph: 2.1, f: 0.015, s: 1.5, k: 0.88 },
        { color: '#ffffff', opacity: 0.95, width: 6.5, ph: 4.0, f: 0.009, s: 0.95, k: 1.0 },
      ].map((cfg) => {
        const p = new scope.Path({
          strokeColor: cfg.color,
          strokeWidth: cfg.width,
          opacity: cfg.opacity,
          strokeCap: 'round',
        });
        for (let i = 0; i <= N; i++) {
          p.add(new scope.Point((i * W) / N, midY));
        }
        return { ...cfg, path: p };
      });

      const statusText = new scope.PointText({
        point: [66, 206],
        content: '',
        fillColor: '#ffffff',
        fontFamily: 'Plus Jakarta Sans, Segoe UI, Arial, sans-serif',
        fontWeight: 'bold',
        fontSize: 38,
      });
      const pctText = new scope.PointText({
        point: [66, 248],
        content: '',
        fillColor: '#F78CA0',
        fontFamily: 'Plus Jakarta Sans, Segoe UI, Arial, sans-serif',
        fontWeight: 'bold',
        fontSize: 24,
      });

      const nodeList = spec.nodes.slice(0, 3);
      const importedNodes = nodeList.map((nd, idx) =>
        importIconAt(
          nd.iconKey,
          240 + idx * 390,
          570,
          nd.label,
          nd.sub,
          3.1
        )
      );
      const ripples = nodeList.map(
        (_, idx) =>
          new scope.Path.Circle({
            center: [240 + idx * 390, 570],
            radius: 14,
            strokeColor: spec.accentHex,
            strokeWidth: 4,
            opacity: 0,
          })
      );

      const levels = [1, 0.62, 0.34, 0.19];
      const marks = [3.5, 6.8, 10.0];

      renderSceneAt = (rawT: number) => {
        const T = rawT % CYCLE_DURATION;
        let level = 1;
        marks.forEach((m, k) => {
          if (T > m) {
            level = levels[k] + (levels[k + 1] - levels[k]) * easeOutCubic((T - m) / 1.4);
          }
        });
        const v = level * easeOutCubic(T / 1.4);
        const amp = 168 * v;
        const stageIdx = T < 3.5 ? 0 : T < 6.8 ? 1 : T < 10.0 ? 2 : 3;
        const stageLabel =
          stageIdx === 0
            ? 'Exposition brute avant maîtrise'
            : `${nodeList[Math.min(stageIdx - 1, nodeList.length - 1)]?.label ?? 'Contrôle'} actif`;

        statusText.content = stageLabel;
        pctText.content = `${Math.round(v * 100)} % d’amplitude résiduelle`;

        waves.forEach((w) => {
          w.path.segments.forEach((seg, i) => {
            const x = (i * W) / N;
            const env = Math.sin((Math.PI * i) / N) * 0.35 + 0.65;
            seg.point = new scope.Point(
              x,
              midY +
                amp *
                  w.k *
                  env *
                  Math.sin(x * w.f * 2 + T * w.s + w.ph) *
                  Math.cos(x * 0.003 + T * 0.3)
            );
          });
          w.path.smooth({ type: 'continuous' });
        });

        marks.forEach((m, k) => {
          const u = clamp01((T - m) / 1.3);
          ripples[k].scaling = new scope.Point(1 + 7.5 * easeOutCubic(u), 1 + 7.5 * easeOutCubic(u));
          ripples[k].opacity = u > 0 && u < 1 ? 1 - u : 0;
        });

        const acceptable = amp <= 46;
        band.fillColor = new scope.Color(
          acceptable ? 0.13 : 0.9,
          acceptable ? 0.77 : 0.28,
          acceptable ? 0.37 : 0.35,
          0.16
        );
        pctText.fillColor = new scope.Color(acceptable ? '#22C55E' : '#F78CA0');

        importedNodes.forEach((n, idx) => {
          const start = 0.8 + idx * 2.2;
          const u1 = easeOutCubic((T - start) / 1.3);
          const u2 = clamp01((T - start - 0.8) / 0.6);
          n.paths.forEach((p) => {
            if (p.data.isDot) {
              p.fillColor = new scope.Color(accent.red, accent.green, accent.blue, u2);
            } else {
              p.dashArray = u1 < 1 ? [p.data.totalLength, p.data.totalLength] : [];
              p.dashOffset = p.data.totalLength * (1 - u1);
              if (p.data.origFill) {
                const c = (p.data.origFill as paper.Color).clone();
                c.alpha = u2;
                p.fillColor = c;
              }
            }
          });
          n.titleText.opacity = u2;
          n.subText.opacity = u2;
          n.halo.fillColor = new scope.Color(
            accent.red,
            accent.green,
            accent.blue,
            stageIdx >= idx + 1 ? 0.22 : 0.05
          );
        });
      };
    } else if (spec.paperPreset === 'orbit-nodes-chain') {
      // Orbital polygon + progressive circular arc + traveling light beacon + SVG emblems
      const cx = W * 0.5;
      const cy = H * 0.57;
      const R = 195;
      const nCount = spec.nodes.length;

      new scope.Path.Circle({
        center: [cx, cy],
        radius: R + 42,
        strokeColor: new scope.Color(1, 1, 1, 0.2),
        strokeWidth: 2,
        dashArray: [4, 14],
      });

      const poly = new scope.Path({
        strokeColor: secondary,
        strokeWidth: 2.5,
        fillColor: new scope.Color(accent.red, accent.green, accent.blue, 0.08),
      });
      const ring = new scope.Path.Circle({
        center: [cx, cy],
        radius: R,
        strokeColor: accent,
        strokeWidth: 7,
        strokeCap: 'round',
      });
      const ringLen = ring.length;

      const importedNodes = spec.nodes.map((nd, i) => {
        const a = -Math.PI / 2 + (i * Math.PI * 2) / nCount;
        const x = cx + R * Math.cos(a);
        const y = cy + R * Math.sin(a);
        poly.add(new scope.Point(x, y));
        return importIconAt(nd.iconKey, x, y, nd.label, nd.sub, 3.6);
      });
      poly.closed = true;

      const centerBadge = new scope.PointText({
        point: [cx, cy + 8],
        content: spec.itemCode,
        justification: 'center',
        fillColor: '#ffffff',
        fontFamily: 'Plus Jakarta Sans, Segoe UI, Arial, sans-serif',
        fontWeight: 'bold',
        fontSize: 44,
      });
      void centerBadge;

      const dotGlow = new scope.Path.Circle({
        center: [cx, cy - R],
        radius: 26,
        fillColor: new scope.Color(secondary.red, secondary.green, secondary.blue, 0.35),
      });
      const dot = new scope.Path.Circle({
        center: [cx, cy - R],
        radius: 9,
        fillColor: '#ffffff',
      });

      renderSceneAt = (rawT: number) => {
        const T = rawT % CYCLE_DURATION;
        const ringProg = easeOutCubic((T - 0.6) / 10.5);
        ring.dashArray = [ringLen, ringLen];
        ring.dashOffset = ringLen * (1 - ringProg);
        poly.opacity = easeOutCubic((T - 9.5) / 2.2);

        const travelU = ((T - 1.0) / 11.5) % 1;
        const pt = ring.getPointAt(clamp01(travelU) * ringLen) || new scope.Point(cx, cy - R);
        dot.position = pt;
        dotGlow.position = pt;
        dot.opacity = dotGlow.opacity = T > 1.0 ? 1 : 0;

        importedNodes.forEach((n, idx) => {
          const start = 0.8 + idx * (9.0 / Math.max(1, nCount));
          const u1 = easeOutCubic((T - start) / 1.4);
          const u2 = clamp01((T - start - 0.6) / 0.6);
          n.paths.forEach((p) => {
            if (p.data.isDot) {
              p.fillColor = new scope.Color(accent.red, accent.green, accent.blue, u2);
            } else {
              p.dashArray = u1 < 1 ? [p.data.totalLength, p.data.totalLength] : [];
              p.dashOffset = p.data.totalLength * (1 - u1);
              if (p.data.origFill) {
                const c = (p.data.origFill as paper.Color).clone();
                c.alpha = u2;
                p.fillColor = c;
              }
            }
          });
          n.titleText.opacity = n.subText.opacity = u2;
          n.titleText.point = new scope.Point(n.x, n.baseY + 92 + 14 * (1 - easeOutBack(u2)));
          n.subText.point = new scope.Point(n.x, n.baseY + 120 + 14 * (1 - easeOutBack(u2)));
          const dist = Math.hypot(pt.x - n.x, pt.y - n.y);
          n.halo.fillColor = new scope.Color(
            accent.red,
            accent.green,
            accent.blue,
            dist < 110 ? 0.3 : 0.06
          );
        });
      };
    } else if (spec.paperPreset === 'comparison-morph') {
      // Split-screen dual architectural comparison connected by Bezier bridge arcs
      const leftX = 300;
      const rightX = 980;
      const midY = 415;

      const leftBox = new scope.Path.Rectangle({
        rectangle: [110, 200, 380, 410],
        radius: 22,
        fillColor: new scope.Color(1, 1, 1, 0.04),
        strokeColor: secondary,
        strokeWidth: 2.5,
      });
      const rightBox = new scope.Path.Rectangle({
        rectangle: [790, 200, 380, 410],
        radius: 22,
        fillColor: new scope.Color(accent.red, accent.green, accent.blue, 0.1),
        strokeColor: accent,
        strokeWidth: 3,
      });

      const bridgeA = new scope.Path({
        strokeColor: secondary,
        strokeWidth: 5,
        strokeCap: 'round',
      });
      bridgeA.add(new scope.Point(490, 340));
      bridgeA.cubicCurveTo(new scope.Point(610, 270), new scope.Point(670, 270), new scope.Point(790, 340));

      const bridgeB = new scope.Path({
        strokeColor: accent,
        strokeWidth: 5,
        strokeCap: 'round',
      });
      bridgeB.add(new scope.Point(490, 480));
      bridgeB.cubicCurveTo(new scope.Point(610, 550), new scope.Point(670, 550), new scope.Point(790, 480));

      const bALen = bridgeA.length;
      const bBLen = bridgeB.length;

      const nodes = spec.nodes.slice(0, 4);
      const coords = [
        [leftX, 345],
        [rightX, 345],
        [640, 225],
        [640, 585],
      ];
      const importedNodes = nodes.map((nd, idx) =>
        importIconAt(nd.iconKey, coords[idx][0], coords[idx][1], nd.label, nd.sub, 3.8)
      );

      const spark = new scope.Path.Circle({
        center: [490, 340],
        radius: 10,
        fillColor: '#ffffff',
      });

      renderSceneAt = (rawT: number) => {
        const T = rawT % CYCLE_DURATION;
        leftBox.opacity = easeOutCubic(T / 1.2);
        rightBox.opacity = easeOutCubic((T - 1.5) / 1.4);

        const pA = easeOutCubic((T - 2.0) / 3.5);
        bridgeA.dashArray = [bALen, bALen];
        bridgeA.dashOffset = bALen * (1 - pA);

        const pB = easeOutCubic((T - 4.0) / 3.5);
        bridgeB.dashArray = [bBLen, bBLen];
        bridgeB.dashOffset = bBLen * (1 - pB);

        const activeU = ((T - 2.2) * 0.14) % 1;
        const pt =
          bridgeA.getPointAt(clamp01(activeU) * bALen) || new scope.Point(leftX, midY);
        spark.position = pt;
        spark.opacity = T > 2.2 ? 1 : 0;

        importedNodes.forEach((n, idx) => {
          const start = 0.8 + idx * 1.8;
          const u1 = easeOutCubic((T - start) / 1.4);
          const u2 = clamp01((T - start - 0.6) / 0.6);
          n.paths.forEach((p) => {
            if (p.data.isDot) {
              p.fillColor = new scope.Color(accent.red, accent.green, accent.blue, u2);
            } else {
              p.dashArray = u1 < 1 ? [p.data.totalLength, p.data.totalLength] : [];
              p.dashOffset = p.data.totalLength * (1 - u1);
              if (p.data.origFill) {
                const c = (p.data.origFill as paper.Color).clone();
                c.alpha = u2;
                p.fillColor = c;
              }
            }
          });
          n.titleText.opacity = n.subText.opacity = u2;
          n.halo.fillColor = new scope.Color(accent.red, accent.green, accent.blue, 0.14 * u2);
        });
      };
    } else if (spec.paperPreset === 'pyramid-cascade') {
      // Stepped architectural pyramid tiers rising sequentially + side SVG emblems
      const tiersCount = Math.min(4, spec.nodes.length);
      const baseCx = 460;
      const baseY = 585;

      const tiers = Array.from({ length: tiersCount }, (_, idx) => {
        const tierIndexFromBottom = idx;
        const w = 520 - tierIndexFromBottom * 105;
        const h = 72;
        const y = baseY - tierIndexFromBottom * 92;
        const rect = new scope.Path.Rectangle({
          rectangle: [baseCx - w / 2, y - h, w, h],
          radius: 14,
          fillColor:
            idx === tiersCount - 1
              ? accent
              : new scope.Color(accent.red, accent.green, accent.blue, 0.22 + idx * 0.15),
          strokeColor: idx === tiersCount - 1 ? '#ffffff' : secondary,
          strokeWidth: 2.5,
        });
        const lbl = new scope.PointText({
          point: [baseCx, y - h / 2 + 8],
          content: spec.nodes[idx]?.label ?? '',
          justification: 'center',
          fillColor: '#ffffff',
          fontFamily: 'Plus Jakarta Sans, Segoe UI, Arial, sans-serif',
          fontWeight: 'bold',
          fontSize: 22,
        });
        return { rect, lbl, baseY: y - h / 2 };
      });

      const downArrow = new scope.Path({
        strokeColor: secondary,
        strokeWidth: 4,
        dashArray: [10, 8],
      });
      downArrow.add(new scope.Point(130, 240));
      downArrow.add(new scope.Point(130, 580));

      const importedNodes = spec.nodes.slice(0, 4).map((nd, idx) =>
        importIconAt(
          nd.iconKey,
          980 + (idx % 2 === 0 ? -110 : 110),
          275 + Math.floor(idx / 2) * 210,
          nd.label,
          nd.sub,
          3.5
        )
      );

      renderSceneAt = (rawT: number) => {
        const T = rawT % CYCLE_DURATION;
        downArrow.dashOffset = -T * 45;

        tiers.forEach((tr, idx) => {
          const p = easeOutBack((T - (0.6 + idx * 1.4)) / 1.1);
          tr.rect.opacity = clamp01(p * 1.5);
          tr.lbl.opacity = clamp01(p * 1.5);
          const dy = (1 - clamp01(p)) * 45;
          tr.rect.position = new scope.Point(baseCx, tr.baseY + dy);
          tr.lbl.point = new scope.Point(baseCx, tr.baseY + 8 + dy);
        });

        importedNodes.forEach((n, idx) => {
          const start = 1.0 + idx * 1.7;
          const u1 = easeOutCubic((T - start) / 1.3);
          const u2 = clamp01((T - start - 0.6) / 0.6);
          n.paths.forEach((p) => {
            if (p.data.isDot) {
              p.fillColor = new scope.Color(accent.red, accent.green, accent.blue, u2);
            } else {
              p.dashArray = u1 < 1 ? [p.data.totalLength, p.data.totalLength] : [];
              p.dashOffset = p.data.totalLength * (1 - u1);
              if (p.data.origFill) {
                const c = (p.data.origFill as paper.Color).clone();
                c.alpha = u2;
                p.fillColor = c;
              }
            }
          });
          n.titleText.opacity = n.subText.opacity = u2;
          n.halo.fillColor = new scope.Color(accent.red, accent.green, accent.blue, 0.15 * u2);
        });
      };
    } else {
      // 'svg-trace-flow': Direct SVG vector import + Catmull-Rom spline + traveling beacon
      const nCount = spec.nodes.length;
      const pts = spec.nodes.map(
        (_, i) =>
          new scope.Point(
            180 + (i * (W - 360)) / Math.max(1, nCount - 1),
            i % 2 === 0 ? 450 : 310
          )
      );

      const connector = new scope.Path({
        strokeColor: secondary,
        strokeWidth: 4,
        strokeCap: 'round',
        opacity: 0.85,
      });
      pts.forEach((p) => connector.add(p));
      connector.smooth({ type: 'catmull-rom' });
      const connLen = Math.max(1, connector.length);

      const importedNodes = spec.nodes.map((nd, i) =>
        importIconAt(nd.iconKey, pts[i].x, pts[i].y, nd.label, nd.sub, 4.3)
      );

      const beaconGlow = new scope.Path.Circle({
        center: pts[0] ?? new scope.Point(200, 360),
        radius: 30,
        fillColor: new scope.Color(1, 0.7, 0.82, 0.35),
      });
      const beacon = new scope.Path.Circle({
        center: pts[0] ?? new scope.Point(200, 360),
        radius: 10,
        fillColor: '#ffffff',
      });

      renderSceneAt = (rawT: number) => {
        const T = rawT % CYCLE_DURATION;
        const connProg = easeOutCubic((T - 0.8) / 9.5);
        connector.dashArray = [connLen, connLen];
        connector.dashOffset = connLen * (1 - connProg);

        const run = T > 2.0;
        const u = ((T - 2.0) * 0.11) % 1;
        const pt = connector.getPointAt(clamp01(u) * connLen) || pts[0];
        beacon.position = pt;
        beaconGlow.position = pt;
        beacon.opacity = beaconGlow.opacity = run ? 1 : 0;

        importedNodes.forEach((n, idx) => {
          const start = 0.8 + idx * (8.5 / Math.max(1, nCount));
          const u1 = easeOutCubic((T - start) / 1.4);
          const u2 = clamp01((T - start - 0.65) / 0.6);
          n.paths.forEach((p) => {
            if (p.data.isDot) {
              p.fillColor = new scope.Color(accent.red, accent.green, accent.blue, u2);
            } else {
              p.dashArray = u1 < 1 ? [p.data.totalLength, p.data.totalLength] : [];
              p.dashOffset = p.data.totalLength * (1 - u1);
              if (p.data.origFill) {
                const c = (p.data.origFill as paper.Color).clone();
                c.alpha = u2;
                p.fillColor = c;
              }
            }
          });
          n.titleText.opacity = n.subText.opacity = u2;
          n.titleText.point = new scope.Point(n.x, n.baseY + 102 + 16 * (1 - easeOutBack(u2)));
          n.subText.point = new scope.Point(n.x, n.baseY + 130 + 16 * (1 - easeOutBack(u2)));

          const near = run && Math.hypot(pt.x - n.x, pt.y - n.y) < 120;
          n.halo.fillColor = new scope.Color(
            accent.red,
            accent.green,
            accent.blue,
            near ? 0.28 : 0.05
          );
        });
      };
    }

    if (prefersReducedMotion) {
      timeRef.current = 12.0;
      setTimeSec(12.0);
      setPlaying(false);
    }

    let rafId = 0;
    let lastTs = performance.now();
    let uiTick = 0;

    const loop = (now: number) => {
      const dt = Math.min(0.1, Math.max(0, (now - lastTs) / 1000));
      lastTs = now;
      if (playingRef.current && !prefersReducedMotion) {
        timeRef.current = (timeRef.current + dt) % CYCLE_DURATION;
        uiTick++;
        if (uiTick % 4 === 0) {
          setTimeSec(timeRef.current);
        }
      }
      renderSceneAt(timeRef.current);
      scope.view.update();
      rafId = requestAnimationFrame(loop);
    };

    renderSceneAt(timeRef.current);
    scope.view.update();
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      scope.project.clear();
      scope.remove();
    };
  }, [spec]);

  return (
    <div className="space-y-2.5">
      <div
        className={`relative w-full overflow-hidden rounded-xl border border-[#2c2c2c] bg-[#12060a] ${
          compact ? 'aspect-[16/9] max-h-[290px]' : 'aspect-[16/9] max-h-[440px]'
        }`}
      >
        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          className="block h-full w-full"
        />

        {/* Compact Timeline Dock */}
        <div className="absolute right-3 bottom-3 left-3 flex flex-wrap items-center gap-2.5 rounded-lg border border-white/15 bg-[#12060a]/90 px-3 py-1.5">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[#ec4899] whitespace-nowrap shrink-0"
          >
            {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            <span>{playing ? 'Pause' : 'Lecture'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              timeRef.current = 0;
              setTimeSec(0);
              setPlaying(true);
            }}
            className="inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-semibold text-[#d4d4d4] transition-colors hover:bg-white/10 hover:text-white whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Rejouer</span>
          </button>

          <input
            type="range"
            min={0}
            max={CYCLE_DURATION}
            step={0.05}
            value={timeSec}
            aria-label={`Timeline Paper.js ${spec.itemCode}`}
            onChange={(e) => {
              const val = Number(e.target.value);
              timeRef.current = val;
              setTimeSec(val);
              setPlaying(false);
            }}
            className="min-w-[90px] flex-1 accent-[#ec4899]"
          />

          <span className="font-mono text-[11px] font-semibold text-[#d4d4d4] tabular-nums whitespace-nowrap shrink-0">
            {timeSec.toFixed(1)} / {CYCLE_DURATION.toFixed(0)} s
          </span>
        </div>
      </div>

      <p className="text-[11px] leading-snug text-[#a8a8a8]">
        {spec.paperNote}
      </p>
    </div>
  );
}
