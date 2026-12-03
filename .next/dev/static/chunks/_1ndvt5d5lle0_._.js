(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/components/CountUp.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>CountUp
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function CountUp({ value }) {
    _s();
    const match = value.match(/^(\d+)(.*)$/);
    const isNumeric = Boolean(match);
    // Primitive values only: a fresh regex match array every render would restart the effect.
    const target = match ? Number(match[1]) : 0;
    const suffix = match ? match[2] : value;
    const [n, setN] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(target);
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CountUp.useEffect": ()=>{
            const el = ref.current;
            if (!el || !isNumeric || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            let raf = 0;
            const io = new IntersectionObserver({
                "CountUp.useEffect": ([entry])=>{
                    if (!entry.isIntersecting) return;
                    io.disconnect();
                    const start = performance.now();
                    const dur = 1400;
                    setN(0);
                    const tick = {
                        "CountUp.useEffect.tick": (now)=>{
                            const t = Math.min((now - start) / dur, 1);
                            const eased = 1 - Math.pow(1 - t, 3);
                            setN(Math.round(target * eased));
                            if (t < 1) raf = requestAnimationFrame(tick);
                        }
                    }["CountUp.useEffect.tick"];
                    raf = requestAnimationFrame(tick);
                }
            }["CountUp.useEffect"], {
                threshold: 0.6
            });
            io.observe(el);
            return ({
                "CountUp.useEffect": ()=>{
                    io.disconnect();
                    cancelAnimationFrame(raf);
                }
            })["CountUp.useEffect"];
        }
    }["CountUp.useEffect"], [
        target,
        isNumeric
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        ref: ref,
        children: [
            isNumeric ? n : "",
            suffix
        ]
    }, void 0, true, {
        fileName: "[project]/components/CountUp.js",
        lineNumber: 44,
        columnNumber: 5
    }, this);
}
_s(CountUp, "y7Ppbptgk7MclA7G7bKvO++REl0=");
_c = CountUp;
var _c;
__turbopack_context__.k.register(_c, "CountUp");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/CritterFooter.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "arcFor",
    ()=>arcFor,
    "bendFor",
    ()=>bendFor,
    "bodyAt",
    ()=>bodyAt,
    "default",
    ()=>CritterFooter,
    "dropStart",
    ()=>dropStart,
    "floorFor",
    ()=>floorFor,
    "makeBody",
    ()=>makeBody,
    "restInRow",
    ()=>restInRow,
    "stepBodies",
    ()=>stepBodies,
    "unitFor",
    ()=>unitFor
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.module.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$geometries$2f$RoundedBoxGeometry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$math$2f$MeshSurfaceSampler$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/examples/jsm/math/MeshSurfaceSampler.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$utils$2f$BufferGeometryUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/examples/jsm/utils/BufferGeometryUtils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$portfolio$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/portfolio.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
// Footer with six fuzzy creatures that drop in, can be dragged, thrown and clicked to hop.
// Converted from the standalone TSX version; colours come from the portfolio's CSS variables.
const CSS = ".fcf-root{position:relative;overflow:hidden;width:100%;box-sizing:border-box;padding:72px clamp(20px,5vw,64px) 0;border-top:2px solid var(--ink);background:var(--paper);color:var(--ink);font-family:var(--font-sans),ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;-webkit-font-smoothing:antialiased}" + ".fcf-root *,.fcf-root *::before,.fcf-root *::after{box-sizing:border-box}" + ".fcf-top{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,2fr);gap:48px}" + ".fcf-name{margin:0;font-size:22px;line-height:1.2;font-weight:700;letter-spacing:-.02em}" + ".fcf-tag{margin:8px 0 0;max-width:26ch;font-size:15px;line-height:1.5;color:var(--ink-2)}" + ".fcf-cols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}" + ".fcf-ct{margin:0 0 14px;font-family:var(--font-mono),monospace;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-2)}" + ".fcf-list{margin:0;padding:0;list-style:none}" + ".fcf-list li{margin:0;line-height:1.3}" + ".fcf-list li+li{margin-top:10px}" + ".fcf-link{position:relative;z-index:3;color:var(--ink);text-decoration:none;font-size:15px;transition:color .2s ease}" + ".fcf-link:hover{color:var(--pink)}" + ".fcf-link:focus-visible,.fcf-again:focus-visible{outline:2px solid var(--cobalt);outline-offset:3px;border-radius:2px}" + ".fcf-bottom{position:relative;z-index:3;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:12px 24px;margin-top:64px;padding-top:20px;border-top:2px solid var(--ink);font-family:var(--font-mono),monospace;font-size:12px;letter-spacing:.06em;text-transform:uppercase;line-height:1.3;color:var(--ink-2)}" + ".fcf-legal{display:inline-flex;flex-wrap:wrap;align-items:baseline;gap:20px}" + ".fcf-legal .fcf-link{font-size:12px;color:var(--ink-2)}" + ".fcf-legal .fcf-link:hover{color:var(--ink)}" + ".fcf-again{margin:0;padding:0;border:0;background:none;font:inherit;line-height:inherit;color:var(--ink);cursor:pointer;text-decoration:underline;text-underline-offset:3px}" + ".fcf-word{position:relative;z-index:1;display:block;left:50%;width:max-content;margin:clamp(48px,7vw,110px) 0 0;padding:0 .065em .05em 0;transform:translateX(-50%);font-family:var(--font-display),sans-serif;font-size:22vw;font-weight:800;letter-spacing:-.065em;line-height:.82;white-space:nowrap;color:var(--ink);user-select:none;-webkit-user-select:none}" + ".fcf-ch{display:inline-block;transform-origin:50% 0}" + ".fcf-stage{position:absolute;left:0;right:0;top:0;bottom:0;z-index:2;pointer-events:none;opacity:0;transition:opacity .4s ease}" + ".fcf-stage.fcf-ready{opacity:1}" + ".fcf-canvas{position:absolute;inset:0;width:100%;height:100%;max-width:none;display:block}" + ".fcf-haze{position:absolute;left:0;right:0;top:0;height:150px;z-index:2;pointer-events:none}" + ".fcf-haze i{position:absolute;inset:0}" + ".fcf-haze i:nth-child(1){-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px);-webkit-mask-image:linear-gradient(#000 0%,#000 55%,transparent 100%);mask-image:linear-gradient(#000 0%,#000 55%,transparent 100%)}" + ".fcf-haze i:nth-child(2){-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);-webkit-mask-image:linear-gradient(#000 0%,#000 30%,transparent 70%);mask-image:linear-gradient(#000 0%,#000 30%,transparent 70%)}" + ".fcf-haze i:nth-child(3){-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);-webkit-mask-image:linear-gradient(#000 0%,transparent 45%);mask-image:linear-gradient(#000 0%,transparent 45%)}" + ".fcf-haze::after{content:'';position:absolute;inset:0;background:linear-gradient(var(--paper),transparent 38%)}" + ".fcf-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}" + "@media (hover:hover) and (pointer:fine){.fcf-root.fcf-over{cursor:grab}}" + ".fcf-root.fcf-grab,.fcf-root.fcf-grab *{cursor:grabbing !important;user-select:none;-webkit-user-select:none}" + "@media (max-width:760px){.fcf-top{grid-template-columns:minmax(0,1fr);gap:36px}.fcf-cols{grid-template-columns:repeat(2,minmax(0,1fr));row-gap:32px}}" + "@media (prefers-reduced-motion:reduce){.fcf-stage,.fcf-link,.fcf-again{transition:none}}";
const DEFAULT_CRITTERS = [
    {
        shape: "cloud",
        colors: [
            "#f0bc14",
            "#ffdc64"
        ],
        eyes: "dashes",
        size: 1.08
    },
    {
        shape: "flower",
        colors: [
            "#e26a9d",
            "#ffbdd9"
        ],
        eyes: "short",
        size: 0.86
    },
    {
        shape: "cube",
        colors: [
            "#2e7ed6",
            "#b3e0ff"
        ],
        eyes: "pills",
        size: 1.22
    },
    {
        shape: "triangle",
        colors: [
            "#fc3b2f",
            "#ffa89c"
        ],
        eyes: "short",
        size: 1.05
    },
    {
        shape: "bean",
        colors: [
            "#32b763",
            "#baf3ca"
        ],
        eyes: "big",
        size: 0.96
    },
    {
        shape: "puff",
        colors: [
            "#a88cf0",
            "#e6dcff"
        ],
        eyes: "pills",
        size: 0.95
    }
];
const COLUMNS = [
    {
        title: "Explore",
        links: [
            {
                label: "About",
                href: "#about"
            },
            {
                label: "Work",
                href: "#work"
            },
            {
                label: "Experience",
                href: "#experience"
            },
            {
                label: "Skills",
                href: "#skills"
            }
        ]
    },
    {
        title: "Contact",
        links: [
            {
                label: "Email",
                href: `mailto:${__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$portfolio$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].email}`
            },
            {
                label: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$portfolio$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].phone,
                href: `tel:${__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$portfolio$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].phoneHref}`
            },
            {
                label: "LinkedIn",
                href: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$portfolio$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].linkedin
            },
            {
                label: "GitHub",
                href: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$portfolio$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].github
            }
        ]
    },
    {
        title: "Elsewhere",
        links: [
            {
                label: "Hire me",
                href: "#contact"
            },
            {
                label: "Back to top",
                href: "#top"
            }
        ]
    }
];
function unitFor(w) {
    return Math.max(40, Math.min(150, w < 640 ? w / 8.8 : w / 9.4));
}
function floorFor(unit) {
    return 10 + unit * 0.16;
}
function makeBody(r, wall = r) {
    return {
        x: 0,
        y: -9999,
        vx: 0,
        vy: 0,
        a: 0,
        va: 0,
        r,
        wall,
        live: false,
        held: false,
        onFloor: false
    };
}
function dropStart(b, i, n, world, rnd) {
    const lane = (i + 0.5 + (rnd() - 0.5) * 0.6) / n;
    b.live = true;
    b.held = false;
    b.onFloor = false;
    b.x = Math.min(world.w - b.wall, Math.max(b.wall, lane * world.w));
    b.y = world.h + b.r + 40 + rnd() * 160;
    b.vx = (rnd() - 0.5) * 140;
    b.vy = -60 - rnd() * 120;
    b.a = (rnd() - 0.5) * 1.2;
    b.va = (rnd() - 0.5) * 3;
}
function restInRow(bodies, world) {
    const gap = world.w / (bodies.length + 1);
    bodies.forEach((b, i)=>{
        b.live = true;
        b.x = gap * (i + 1);
        b.y = world.floor + b.r;
        b.vx = b.vy = b.a = b.va = 0;
        b.onFloor = true;
    });
}
function stepBodies(bodies, world, dt, hand) {
    const impacts = [];
    const e = Math.max(0, Math.min(0.9, world.bounce));
    for(let i = 0; i < bodies.length; i++){
        const b = bodies[i];
        impacts[i] = 0;
        if (!b.live) continue;
        if (b.held && hand) {
            const tx = Math.min(world.w - b.wall, Math.max(b.wall, hand.x));
            const ty = Math.min(world.h - b.r * 0.6, Math.max(world.floor + b.r, hand.y));
            b.vx = (tx - b.x) * 18;
            b.vy = (ty - b.y) * 18;
            b.va += (-b.vx * 0.00025 - b.va) * 4 * dt;
        } else b.vy -= world.gravity * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.a += b.va * dt;
        b.onFloor = false;
        if (b.y - b.r < world.floor) {
            b.y = world.floor + b.r;
            if (b.vy < -80) impacts[i] = Math.min(1, -b.vy / 1400);
            b.vy = -b.vy * e;
            if (Math.abs(b.vy) < 60) b.vy = 0;
            b.onFloor = true;
            b.vx *= 1 - 3 * dt;
            b.va += (-b.vx / b.r - b.va) * Math.min(1, 3 * dt);
        }
        if (b.x - b.wall < 0) {
            b.x = b.wall;
            b.vx = Math.abs(b.vx) * e;
        }
        if (b.x + b.wall > world.w) {
            b.x = world.w - b.wall;
            b.vx = -Math.abs(b.vx) * e;
        }
        b.va *= 1 - 0.6 * dt;
        if (b.onFloor) {
            const tilt = Math.atan2(Math.sin(b.a), Math.cos(b.a));
            b.va += -tilt * 38 * dt;
            b.va *= 1 - 4 * dt;
        }
    }
    for(let i = 0; i < bodies.length; i++){
        for(let j = i + 1; j < bodies.length; j++){
            const p = bodies[i], q = bodies[j];
            if (!p.live || !q.live) continue;
            const dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy), min = (p.r + q.r) * 0.92;
            if (d <= 0 || d >= min) continue;
            const nx = dx / d, ny = dy / d, half = (min - d) / 2;
            p.x -= nx * half;
            p.y -= ny * half;
            q.x += nx * half;
            q.y += ny * half;
            const closing = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny;
            if (closing < 0) {
                const jn = -(1 + e) * closing / 2;
                p.vx -= jn * nx;
                p.vy -= jn * ny;
                q.vx += jn * nx;
                q.vy += jn * ny;
                const slide = (q.vx - p.vx) * -ny + (q.vy - p.vy) * nx;
                p.va += slide * 0.002;
                q.va -= slide * 0.002;
            }
        }
    }
    for (const b of bodies){
        if (!b.live) continue;
        if (b.x - b.wall < 0) b.x = b.wall;
        if (b.x + b.wall > world.w) b.x = world.w - b.wall;
        if (b.y - b.r < world.floor) {
            b.y = world.floor + b.r;
            if (b.vy < 0) b.vy = 0;
        }
        if (b.held && hand && b.y > world.h - b.r * 0.6) b.y = world.h - b.r * 0.6;
    }
    return impacts;
}
function bodyAt(bodies, x, y) {
    for(let i = bodies.length - 1; i >= 0; i--){
        const b = bodies[i];
        if (b.live && Math.hypot(b.x - x, b.y - y) < b.r * 0.95) return i;
    }
    return -1;
}
function arcFor(i, n, w) {
    const c = n > 1 ? i / (n - 1) * 2 - 1 : 0;
    return {
        x: w * 0.14 * c,
        y: w * 0.2 * c * c,
        deg: w * 13 * c
    };
}
function bendFor(top, height, viewport) {
    const seen = (viewport - top) / Math.max(1, height);
    return 1 - Math.min(1, Math.max(0, seen));
}
// ---- creatures ----
const FUR_VERT = "attribute vec3 aRoot;attribute vec3 aNrm;attribute vec4 aHair;" + "uniform float uTime,uWind,uJolt,uStroke;uniform vec3 uHand;" + "varying float vS;varying float vTint;varying vec3 vN;" + "void main(){" + "float s=position.y;float s2=s*s;vec3 n=normalize(aNrm);" + "vec3 ref=abs(n.y)<0.9?vec3(0.,1.,0.):vec3(1.,0.,0.);" + "vec3 u=normalize(cross(n,ref));vec3 v=cross(n,u);" + "float cs=cos(aHair.x),sn=sin(aHair.x);vec3 side=u*cs+v*sn;vec3 lean=v*cs-u*sn;" + "float len=aHair.y;" + "vec3 p=aRoot+side*position.x+n*s*len+lean*aHair.z*s2*len;" + "float sway=0.7*sin(uTime*1.1+dot(aRoot,vec3(1.6,1.2,1.4)))+0.3*sin(uTime*1.7+dot(aRoot,vec3(-2.,2.5,.6)));" + "vec3 wd=normalize(vec3(1.,0.,.45));wd-=n*dot(wd,n);" + "p+=wd*(sway*uWind*s2*len*.55);" + "p+=side*(sin(uTime*32.+aHair.w*40.)*uJolt*s2*len*.45);" + "vec3 off=aRoot-uHand;float f=uStroke*smoothstep(.42,0.,length(off));" + "vec3 tang=off-n*dot(off,n);tang=length(tang)>1e-4?normalize(tang):side;" + "p+=tang*(f*s2*len*1.5)-n*(f*s*len*.35);" + "vS=s;vTint=aHair.w;vN=normalize(mat3(modelMatrix)*n);" + "gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}";
const FUR_FRAG = "uniform vec3 uRoot,uMid,uTip,uSun;varying float vS;varying float vTint;varying vec3 vN;" + "void main(){" + "vec3 c=mix(uRoot,uMid,smoothstep(0.,.45,vS));c=mix(c,uTip,smoothstep(.5,1.,vS));" + "c*=.94+vTint*.12;" + "float lit=max(dot(normalize(vN),normalize(uSun)),0.)*.32+.8;" + "c*=lit*mix(.86,1.,smoothstep(0.,.5,vS));" + "gl_FragColor=vec4(c,1.);}";
const EYES = {
    pills: [
        0.055,
        0.11,
        0,
        0.13
    ],
    short: [
        0.04,
        0.06,
        0,
        0.1
    ],
    dashes: [
        0.038,
        0.13,
        1.2,
        0.15
    ],
    big: [
        0.068,
        0.11,
        0,
        0.115
    ]
};
const EYE_LINE = {
    cloud: 0.05,
    flower: 0.05,
    cube: 0.05,
    triangle: -0.16,
    bean: 0.02,
    puff: -0.03
};
const hash = (n)=>{
    const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return s - Math.floor(s);
};
function darker(hex, k) {
    const s = {
        r: 0,
        g: 0,
        b: 0
    };
    new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](hex).getRGB(s, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SRGBColorSpace"]);
    return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]().setRGB(s.r * (1 - k), s.g * (1 - k), s.b * (1 - k), __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SRGBColorSpace"]);
}
function smooth(g) {
    g.deleteAttribute("normal");
    g.deleteAttribute("uv");
    const m = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$utils$2f$BufferGeometryUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mergeVertices"])(g, 1e-3);
    m.computeVertexNormals();
    g.dispose();
    return m;
}
function puffUp(outline) {
    const g = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ExtrudeGeometry"](outline, {
        depth: 0.3,
        bevelEnabled: true,
        bevelThickness: 0.14,
        bevelSize: 0.1,
        bevelSegments: 6,
        curveSegments: 24
    });
    g.center();
    return smooth(g);
}
function polar(radius, sx = 1, sy = 1, steps = 180) {
    const s = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Shape"]();
    for(let k = 0; k <= steps; k++){
        const t = k / steps * Math.PI * 2;
        const r = radius(t);
        const x = Math.cos(t + Math.PI / 2) * r * sx, y = Math.sin(t + Math.PI / 2) * r * sy;
        if (k) s.lineTo(x, y);
        else s.moveTo(x, y);
    }
    return s;
}
function bodyGeometry(shape) {
    if (shape === "cube") return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$geometries$2f$RoundedBoxGeometry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBoxGeometry"](1, 1, 1, 8, 0.24);
    if (shape === "cloud") return puffUp(polar((t)=>0.5 + 0.055 * Math.cos(5 * t + 0.6) + 0.03 * Math.cos(3 * t + 1.4)));
    if (shape === "flower") return puffUp(polar((t)=>0.47 + 0.15 * Math.cos(5 * t)));
    if (shape === "puff") {
        const s = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Shape"]();
        for(let k = 0; k <= 200; k++){
            const t = k / 200 * Math.PI * 2;
            const top = Math.min(1, Math.max(0, Math.sin(t) * 1.6));
            const r = 0.46 + 0.08 * Math.cos(6 * t + Math.PI) * top;
            const x = Math.cos(t) * r * 1.32, y = Math.sin(t) * r * 0.82;
            if (k) s.lineTo(x, y);
            else s.moveTo(x, y);
        }
        return puffUp(s);
    }
    if (shape === "bean") {
        const s = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Shape"](), half = 0.64, rad = 0.36;
        s.moveTo(-half + rad, -rad);
        s.lineTo(half - rad, -rad * 0.92);
        s.absarc(half - rad, 0, rad * 0.97, -Math.PI / 2, Math.PI / 2, false);
        s.lineTo(-half + rad, rad);
        s.absarc(-half + rad, 0, rad, Math.PI / 2, Math.PI * 3 / 2, false);
        return puffUp(s);
    }
    // rounded triangle: each corner replaced by a quadratic through the vertex
    const pts = [
        [
            0,
            0.6
        ],
        [
            -0.66,
            -0.46
        ],
        [
            0.66,
            -0.46
        ]
    ], cut = 0.16, s = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Shape"]();
    pts.forEach((p, k)=>{
        const prev = pts[(k + 2) % 3], next = pts[(k + 1) % 3];
        const lp = Math.hypot(prev[0] - p[0], prev[1] - p[1]), ln = Math.hypot(next[0] - p[0], next[1] - p[1]);
        const a = [
            p[0] + (prev[0] - p[0]) * cut / lp,
            p[1] + (prev[1] - p[1]) * cut / lp
        ];
        const b = [
            p[0] + (next[0] - p[0]) * cut / ln,
            p[1] + (next[1] - p[1]) * cut / ln
        ];
        if (k) s.lineTo(a[0], a[1]);
        else s.moveTo(a[0], a[1]);
        s.quadraticCurveTo(p[0], p[1], b[0], b[1]);
    });
    s.closePath();
    return puffUp(s);
}
function halfWidth(geo, tilt, yaw) {
    const pos = geo.getAttribute("position"), v = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](), turn = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Euler"](tilt, yaw, 0);
    let m = 0;
    for(let k = 0; k < pos.count; k++)m = Math.max(m, Math.abs(v.fromBufferAttribute(pos, k).applyEuler(turn).x));
    return m;
}
function strandCard() {
    const segs = 5, pos = [], idx = [];
    for(let k = 0; k <= segs; k++){
        const t = k / segs, half = 0.019 * Math.pow(1 - t, 0.85) + 0.0008;
        pos.push(-half, t, 0, half, t, 0);
    }
    for(let k = 0; k < segs; k++){
        const a = k * 2;
        idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
    return {
        pos,
        idx
    };
}
function CritterFooter({ wordmark = "Nimisha", name = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$portfolio$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].name, tagline = "Open to Software Developer roles. Let's build something fast.", columns = COLUMNS, legal = [], copyright = `© ${new Date().getFullYear()} ${__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$portfolio$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].name}`, critters = DEFAULT_CRITTERS, gravity = 2600, bounce = 0.32, wind = 1, density = 1, sound = true, volume = 0.4, curve = true, idleHops = true, dropLabel = "Drop them again", onDrop, onCritterClick, className }) {
    _s();
    const rootRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"](null);
    const wordRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"](null);
    const stageRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"](null);
    const hazeRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"](null);
    const dropRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"]({
        "CritterFooter.useRef[dropRef]": ()=>{}
    }["CritterFooter.useRef[dropRef]"]);
    const live = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"]({
        onDrop,
        onCritterClick,
        sound,
        volume
    });
    live.current = {
        onDrop,
        onCritterClick,
        sound,
        volume
    };
    const [ready, setReady] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"](false);
    // ---- the scene: creatures, physics, pointer ----
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "CritterFooter.useEffect": ()=>{
            const root = rootRef.current, stage = stageRef.current;
            if (!root || !stage) return;
            const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            let gl;
            try {
                gl = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WebGLRenderer"]({
                    antialias: true,
                    alpha: true,
                    powerPreference: "high-performance"
                });
            } catch  {
                return; // no WebGL: the footer still works, just without its residents
            }
            gl.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
            gl.setClearColor(0x000000, 0);
            gl.domElement.className = "fcf-canvas";
            stage.appendChild(gl.domElement);
            const scene = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Scene"]();
            const cam = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["OrthographicCamera"](0, 1, 1, 0, -2000, 2000);
            cam.position.z = 1000;
            const world = {
                w: 1,
                h: 1,
                floor: 10,
                gravity,
                bounce
            };
            let unit = 100;
            const place = {
                "CritterFooter.useEffect.place": ()=>{
                    const row = root.querySelector(".fcf-bottom");
                    const word = wordRef.current, haze = hazeRef.current;
                    if (row) {
                        const top = row.offsetTop + row.offsetHeight + 6;
                        stage.style.top = top + "px";
                        if (haze) {
                            haze.style.top = top + "px";
                            haze.style.height = Math.max(36, (word ? word.offsetTop : top + 150) - top - 4) + "px";
                        }
                    }
                    world.w = Math.max(1, stage.clientWidth);
                    world.h = Math.max(1, stage.clientHeight);
                    gl.setSize(world.w, world.h, false);
                    cam.right = world.w;
                    cam.top = world.h;
                    cam.updateProjectionMatrix();
                    unit = unitFor(world.w);
                    world.floor = floorFor(unit);
                }
            }["CritterFooter.useEffect.place"];
            place();
            const clock = {
                value: 0
            };
            const windU = {
                value: reduced ? 0 : wind
            };
            const sun = {
                value: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](0.4, 1, 0.8)
            };
            const blob = ({
                "CritterFooter.useEffect.blob": ()=>{
                    const c = document.createElement("canvas");
                    c.width = c.height = 64;
                    const x = c.getContext("2d");
                    if (x) {
                        const g = x.createRadialGradient(32, 32, 2, 32, 32, 32);
                        g.addColorStop(0, "rgba(20,20,30,0.34)");
                        g.addColorStop(0.5, "rgba(20,20,30,0.14)");
                        g.addColorStop(1, "rgba(20,20,30,0)");
                        x.fillStyle = g;
                        x.fillRect(0, 0, 64, 64);
                    }
                    return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CanvasTexture"](c);
                }
            })["CritterFooter.useEffect.blob"]();
            const card = strandCard();
            const white = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                color: 0xffffff
            });
            const strands = Math.round(10000 * Math.max(0.2, density) * (world.w < 640 ? 0.6 : 1));
            const bodies = [];
            const rigs = critters.map({
                "CritterFooter.useEffect.rigs": (spec, i)=>{
                    const k = Math.max(0.5, Math.min(1.8, spec.size ?? 1));
                    const geo = bodyGeometry(spec.shape);
                    geo.computeBoundingBox();
                    const front = geo.boundingBox ? geo.boundingBox.max.z : 0.3;
                    const yaw = -0.22 + hash(i * 3.3) * 0.3;
                    const reach = halfWidth(geo, 0.16, yaw) + 0.24;
                    const core = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](geo, new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                        color: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](spec.colors[0])
                    }));
                    const [er, el, tilt, gap] = EYES[spec.eyes];
                    const eyeY = EYE_LINE[spec.shape];
                    const clear = er + el / 2 + 0.09;
                    const sampler = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$math$2f$MeshSurfaceSampler$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshSurfaceSampler"](core).build();
                    const roots = new Float32Array(strands * 3), nrms = new Float32Array(strands * 3), hair = new Float32Array(strands * 4);
                    const p = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](), n = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]();
                    for(let s = 0; s < strands; s++){
                        const seed = s * 7.13 + i * 97;
                        sampler.sample(p, n);
                        n.normalize();
                        let len = 0.15 * (0.86 + hash(seed + 3.1) * 0.28);
                        if (n.z > 0.4 && p.z > front - 0.2) {
                            const d = Math.min(Math.hypot(p.x - gap, p.y - eyeY), Math.hypot(p.x + gap, p.y - eyeY));
                            if (d < clear) len *= 0.08 + 0.92 * (d / clear) ** 2;
                        }
                        const bend = n.z > 0.55 ? (0.42 + hash(seed + 7.9) * 0.36) * Math.min(1, len / 0.12) : (hash(seed + 7.9) - 0.5) * 0.38;
                        roots.set([
                            p.x,
                            p.y,
                            p.z
                        ], s * 3);
                        nrms.set([
                            n.x,
                            n.y,
                            n.z
                        ], s * 3);
                        hair.set([
                            hash(seed + 5.3) * Math.PI * 2,
                            len,
                            bend,
                            hash(seed + 9.2)
                        ], s * 4);
                    }
                    const fg = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["InstancedBufferGeometry"]();
                    fg.setAttribute("position", new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Float32BufferAttribute"](card.pos, 3));
                    fg.setIndex(card.idx);
                    fg.setAttribute("aRoot", new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["InstancedBufferAttribute"](roots, 3));
                    fg.setAttribute("aNrm", new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["InstancedBufferAttribute"](nrms, 3));
                    fg.setAttribute("aHair", new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["InstancedBufferAttribute"](hair, 4));
                    fg.instanceCount = strands;
                    const u = {
                        uJolt: {
                            value: 0
                        },
                        uStroke: {
                            value: 0
                        },
                        uHand: {
                            value: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](9, 9, 9)
                        }
                    };
                    const disp = {
                        "CritterFooter.useEffect.rigs.disp": (c)=>c.clone().convertLinearToSRGB()
                    }["CritterFooter.useEffect.rigs.disp"];
                    const fur = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](fg, new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ShaderMaterial"]({
                        vertexShader: FUR_VERT,
                        fragmentShader: FUR_FRAG,
                        side: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DoubleSide"],
                        uniforms: {
                            uTime: clock,
                            uWind: windU,
                            uSun: sun,
                            uRoot: {
                                value: disp(darker(spec.colors[0], 0.2))
                            },
                            uMid: {
                                value: disp(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](spec.colors[0]))
                            },
                            uTip: {
                                value: disp(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](spec.colors[1]))
                            },
                            ...u
                        }
                    }));
                    fur.frustumCulled = false;
                    const face = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
                    face.position.set(0, eyeY, front + 0.13);
                    const pill = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CapsuleGeometry"](er, el, 6, 16);
                    const eyes = [], pupils = [];
                    for (const side of [
                        -1,
                        1
                    ]){
                        const lid = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
                        lid.position.x = side * gap;
                        const m = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](pill, white);
                        m.rotation.z = -tilt;
                        m.scale.z = 0.45;
                        lid.add(m);
                        face.add(lid);
                        eyes.push(lid);
                        pupils.push(m);
                    }
                    const inner = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
                    inner.add(core, fur, face);
                    inner.rotation.set(0.16, yaw, 0);
                    const outer = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
                    outer.add(inner);
                    outer.scale.setScalar(unit * k);
                    scene.add(outer);
                    const shadow = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PlaneGeometry"](1, 1), new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                        map: blob,
                        transparent: true,
                        depthWrite: false
                    }));
                    shadow.position.z = -900;
                    shadow.visible = false;
                    scene.add(shadow);
                    bodies.push(makeBody(unit * 0.68 * k, unit * reach * k));
                    return {
                        shape: spec.shape,
                        reach,
                        outer,
                        inner,
                        eyes,
                        pupils,
                        shadow,
                        u,
                        k,
                        yaw,
                        spin: 0,
                        spinV: 0,
                        sq: 0,
                        sqV: 0,
                        jx: 0,
                        jy: 0,
                        jvx: 0,
                        jvy: 0,
                        blinkAt: 1 + hash(i * 5.5) * 4,
                        blink: -1,
                        lastThud: 0
                    };
                }
            }["CritterFooter.useEffect.rigs"]);
            // ---- sound: tiny synthesised blips, only after a gesture ----
            let audio = null;
            const wake = {
                "CritterFooter.useEffect.wake": ()=>{
                    if (!live.current.sound) return;
                    try {
                        if (!audio) audio = new AudioContext();
                        if (audio.state === "suspended") void audio.resume();
                    } catch  {
                        audio = null;
                    }
                }
            }["CritterFooter.useEffect.wake"];
            const blip = {
                "CritterFooter.useEffect.blip": (from, to, dur, gain, type = "sine")=>{
                    if (!audio || audio.state !== "running" || !live.current.sound) return;
                    const t = audio.currentTime, o = audio.createOscillator(), g = audio.createGain();
                    const peak = Math.max(0, Math.min(1, live.current.volume)) * gain;
                    o.type = type;
                    o.frequency.setValueAtTime(from, t);
                    o.frequency.exponentialRampToValueAtTime(Math.max(30, to), t + dur);
                    g.gain.setValueAtTime(0, t);
                    g.gain.linearRampToValueAtTime(peak, t + 0.008);
                    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
                    o.connect(g).connect(audio.destination);
                    o.start(t);
                    o.stop(t + dur + 0.02);
                }
            }["CritterFooter.useEffect.blip"];
            const timers = [];
            const later = {
                "CritterFooter.useEffect.later": (ms, fn)=>{
                    timers.push(window.setTimeout(fn, ms));
                }
            }["CritterFooter.useEffect.later"];
            // ---- dropping in ----
            const leaving = bodies.map({
                "CritterFooter.useEffect.leaving": ()=>0
            }["CritterFooter.useEffect.leaving"]);
            const drop = {
                "CritterFooter.useEffect.drop": ()=>{
                    timers.forEach(clearTimeout);
                    timers.length = 0;
                    if (reduced) {
                        restInRow(bodies, world);
                        live.current.onDrop?.();
                        return;
                    }
                    const start = performance.now();
                    bodies.forEach({
                        "CritterFooter.useEffect.drop": (b, i)=>{
                            const at = i * 260 + Math.random() * 120;
                            if (!b.live) {
                                b.y = -9999;
                                later(at, {
                                    "CritterFooter.useEffect.drop": ()=>dropIn(i)
                                }["CritterFooter.useEffect.drop"]);
                                return;
                            }
                            // already here: hop up and out through the haze first, then drop back in on the same cadence
                            later(i * 70, {
                                "CritterFooter.useEffect.drop": ()=>{
                                    if (held === i) release();
                                    b.onFloor = false;
                                    b.vy = 1.25 * Math.sqrt(2 * world.gravity * Math.max(0, world.h - b.y + b.r * 1.5 + 60));
                                    b.vx += (Math.random() - 0.5) * 120;
                                    b.va += (Math.random() - 0.5) * 6;
                                    leaving[i] = start + 520 + at;
                                }
                            }["CritterFooter.useEffect.drop"]);
                        }
                    }["CritterFooter.useEffect.drop"]);
                    live.current.onDrop?.();
                }
            }["CritterFooter.useEffect.drop"];
            const dropIn = {
                "CritterFooter.useEffect.dropIn": (i)=>{
                    leaving[i] = 0;
                    dropStart(bodies[i], i, bodies.length, world, Math.random);
                    const r = rigs[i];
                    r.spin = (Math.random() - 0.5) * 2;
                    r.spinV = (Math.random() < 0.5 ? -1 : 1) * (3 + Math.random() * 4);
                    r.sq = r.sqV = 0;
                }
            }["CritterFooter.useEffect.dropIn"];
            dropRef.current = drop;
            let dropped = false;
            const watch = {
                "CritterFooter.useEffect.watch": ()=>{
                    if (dropped) return;
                    const r = root.getBoundingClientRect();
                    if (bendFor(r.top, r.height, window.innerHeight) <= 0.015 || r.bottom <= window.innerHeight + 2) {
                        dropped = true;
                        later(curve && !reduced ? 260 : 0, drop);
                    }
                }
            }["CritterFooter.useEffect.watch"];
            window.addEventListener("scroll", watch, {
                passive: true
            });
            window.addEventListener("resize", watch);
            // ---- pointer: gaze, brushing, grab, throw, click-to-hop ----
            let hx = -1e4, hy = -1e4, hvx = 0, hvy = 0, lastMove = 0;
            let held = -1, grabAt = {
                x: 0,
                y: 0
            }, moved = false;
            const local = {
                "CritterFooter.useEffect.local": (e)=>{
                    const r = stage.getBoundingClientRect();
                    return {
                        x: e.clientX - r.left,
                        y: r.bottom - e.clientY
                    };
                }
            }["CritterFooter.useEffect.local"];
            const track = {
                "CritterFooter.useEffect.track": (e)=>{
                    const p = local(e), now = performance.now(), dt = Math.max(8, now - lastMove) / 1000;
                    hvx = (p.x - hx) / dt;
                    hvy = (p.y - hy) / dt;
                    hx = p.x;
                    hy = p.y;
                    lastMove = now;
                    if (Math.abs(hvx) > 4000 || Math.abs(hvy) > 4000) hvx = hvy = 0;
                    if (held < 0) root.classList.toggle("fcf-over", bodyAt(bodies, p.x, p.y) >= 0);
                }
            }["CritterFooter.useEffect.track"];
            const leave = {
                "CritterFooter.useEffect.leave": ()=>{
                    hx = hy = -1e4;
                    root.classList.remove("fcf-over");
                }
            }["CritterFooter.useEffect.leave"];
            const dragMove = {
                "CritterFooter.useEffect.dragMove": (e)=>{
                    track(e);
                    if (Math.hypot(hx - grabAt.x, hy - grabAt.y) > 6) moved = true;
                }
            }["CritterFooter.useEffect.dragMove"];
            const release = {
                "CritterFooter.useEffect.release": ()=>{
                    window.removeEventListener("pointermove", dragMove);
                    window.removeEventListener("pointerup", release);
                    window.removeEventListener("pointercancel", release);
                    root.classList.remove("fcf-grab");
                    const i = held;
                    held = -1;
                    if (i < 0) return;
                    const b = bodies[i];
                    b.held = false;
                    if (!moved) {
                        b.vy = 950 + Math.random() * 250;
                        b.vx += (Math.random() - 0.5) * 300;
                        b.va += (Math.random() - 0.5) * 9;
                        b.onFloor = false;
                        blip(220, 520, 0.12, 0.35);
                        later(90, {
                            "CritterFooter.useEffect.release": ()=>blip(520, 240, 0.18, 0.25)
                        }["CritterFooter.useEffect.release"]);
                        live.current.onCritterClick?.(rigs[i].shape);
                    } else {
                        const v = Math.hypot(b.vx, b.vy), cap = 2600;
                        if (v > cap) {
                            b.vx *= cap / v;
                            b.vy *= cap / v;
                        }
                    }
                }
            }["CritterFooter.useEffect.release"];
            const grab = {
                "CritterFooter.useEffect.grab": (e)=>{
                    if (reduced || e.target.closest("a,button,input")) return;
                    const p = local(e), i = bodyAt(bodies, p.x, p.y);
                    if (i < 0) return;
                    e.preventDefault();
                    wake();
                    blip(520, 980, 0.07, 0.35);
                    held = i;
                    bodies[i].held = true;
                    grabAt = p;
                    moved = false;
                    hx = p.x;
                    hy = p.y;
                    root.classList.add("fcf-grab");
                    window.addEventListener("pointermove", dragMove);
                    window.addEventListener("pointerup", release);
                    window.addEventListener("pointercancel", release);
                }
            }["CritterFooter.useEffect.grab"];
            root.addEventListener("pointermove", track);
            root.addEventListener("pointerleave", leave);
            root.addEventListener("pointerdown", grab);
            const ro = new ResizeObserver({
                "CritterFooter.useEffect": ()=>{
                    place();
                    bodies.forEach({
                        "CritterFooter.useEffect": (b, i)=>{
                            b.r = unit * 0.68 * rigs[i].k;
                            b.wall = unit * rigs[i].reach * rigs[i].k;
                            b.x = Math.min(world.w - b.wall, Math.max(b.wall, b.x));
                            if (b.live && b.y - b.r < world.floor) b.y = world.floor + b.r;
                        }
                    }["CritterFooter.useEffect"]);
                    if (reduced && dropped) restInRow(bodies, world);
                }
            }["CritterFooter.useEffect"]);
            ro.observe(stage);
            ro.observe(root);
            // ---- frame loop, paused off screen ----
            let onScreen = false, raf = 0, last = performance.now(), time = 0, nextHop = 4;
            const handLocal = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]();
            const frame = {
                "CritterFooter.useEffect.frame": (now)=>{
                    raf = 0;
                    if (!onScreen) return;
                    const dt = Math.min(0.033, (now - last) / 1000);
                    last = now;
                    time += dt;
                    clock.value = time;
                    if (!reduced) {
                        const hand = held >= 0 ? {
                            x: hx,
                            y: hy
                        } : null;
                        for(let s = 0; s < 3; s++){
                            const hits = stepBodies(bodies, world, dt / 3, hand);
                            hits.forEach({
                                "CritterFooter.useEffect.frame": (h, i)=>{
                                    if (h <= 0) return;
                                    const r = rigs[i];
                                    r.u.uJolt.value = h;
                                    r.sqV -= h * 9;
                                    r.jvy -= h * 2.4;
                                    const t = performance.now();
                                    if (h >= 0.12 && t - r.lastThud > 140) {
                                        r.lastThud = t;
                                        blip(150 - r.k * 30, 60, 0.16, 0.5 * h, "triangle");
                                    }
                                }
                            }["CritterFooter.useEffect.frame"]);
                        }
                        // re-drop: a body that has left through the top waits off stage for its turn to fall back in
                        leaving.forEach({
                            "CritterFooter.useEffect.frame": (at, i)=>{
                                const b = bodies[i];
                                if (at <= 0 || !b.live) return;
                                if (b.y - b.r * 1.5 > world.h || now > at + 400) {
                                    b.live = false;
                                    b.y = -9999;
                                    b.vx = b.vy = 0;
                                    leaving[i] = -1;
                                    later(Math.max(0, at - now), {
                                        "CritterFooter.useEffect.frame": ()=>dropIn(i)
                                    }["CritterFooter.useEffect.frame"]);
                                }
                            }
                        }["CritterFooter.useEffect.frame"]);
                    }
                    const aware = hx > -1000;
                    bodies.forEach({
                        "CritterFooter.useEffect.frame": (b, i)=>{
                            const r = rigs[i];
                            r.shadow.visible = b.live;
                            r.outer.visible = b.live;
                            if (!b.live) return;
                            if (!reduced) {
                                // brushing past ruffles the fur and nudges the body
                                if (held < 0 && aware && Math.hypot(b.x - hx, b.y - hy) < b.r * 1.05) {
                                    b.vx += hvx * 0.06;
                                    if (hvy > 0) b.vy += hvy * 0.05;
                                    b.va -= hvx * 0.0006;
                                    r.inner.worldToLocal(handLocal.set(hx, hy, unit * 0.5));
                                    r.u.uHand.value.copy(handLocal);
                                    r.u.uStroke.value = Math.min(1, r.u.uStroke.value + 0.2);
                                }
                                r.u.uStroke.value *= Math.pow(0.05, dt);
                                r.u.uJolt.value *= Math.pow(0.03, dt);
                                // blink every 2–6 s, 150 ms
                                if (r.blink < 0 && time > r.blinkAt) r.blink = 0;
                                let lid = 1;
                                if (r.blink >= 0) {
                                    r.blink += dt / 0.15;
                                    lid = 1 - Math.sin(Math.min(1, r.blink) * Math.PI) * 0.9;
                                    if (r.blink >= 1) {
                                        r.blink = -1;
                                        r.blinkAt = time + 2 + Math.random() * 4;
                                    }
                                }
                                r.eyes.forEach({
                                    "CritterFooter.useEffect.frame": (g)=>g.scale.y = lid
                                }["CritterFooter.useEffect.frame"]);
                                // eyes follow the pointer (in the body's own frame) and jiggle on landings
                                const dx = aware ? hx - b.x : 0, dy = aware ? hy - b.y : 0, dist = Math.hypot(dx, dy) || 1;
                                const reach = aware ? Math.min(1, dist / 220) : 0;
                                const ca = Math.cos(-b.a), sa = Math.sin(-b.a);
                                const gx = (dx / dist * ca - dy / dist * sa) * reach, gy = (dx / dist * sa + dy / dist * ca) * reach;
                                r.jvx += (-r.jx * 140 - r.jvx * 7 - b.vx * 0.0009) * dt;
                                r.jvy += (-r.jy * 140 - r.jvy * 7 - b.vy * 0.0009) * dt;
                                r.jx += r.jvx * dt;
                                r.jy += r.jvy * dt;
                                const range = 0.035;
                                r.pupils.forEach({
                                    "CritterFooter.useEffect.frame": (m)=>{
                                        let tx = gx * range + r.jx * range * 3, ty = gy * range + r.jy * range * 3;
                                        const l = Math.hypot(tx, ty);
                                        if (l > range) {
                                            tx *= range / l;
                                            ty *= range / l;
                                        }
                                        m.position.x += (tx - m.position.x) * Math.min(1, dt * 14);
                                        m.position.y += (ty - m.position.y) * Math.min(1, dt * 14);
                                    }
                                }["CritterFooter.useEffect.frame"]);
                                r.inner.rotation.x = 0.16 - gy * 0.12;
                                r.inner.rotation.y = r.yaw + r.spin + gx * 0.18;
                                if (b.onFloor || b.y - b.r < world.floor + 3) r.spinV += (-r.spin * 60 - r.spinV * 9) * dt;
                                else r.spinV *= 1 - 0.3 * dt;
                                r.spin += r.spinV * dt;
                                // stretch while falling, squash on landing
                                const target = b.onFloor ? 0 : Math.min(0.14, Math.abs(b.vy) / 6000);
                                r.sqV += ((target - r.sq) * 220 - r.sqV * 11) * dt;
                                r.sq += r.sqV * dt;
                            }
                            const breath = reduced ? 1 : 1 + Math.sin(time * 2 + b.r) * 0.015;
                            const sy = breath * (1 + r.sq), sx = (2 - breath) * (1 - r.sq * 0.55);
                            r.outer.position.set(b.x, b.y - (1 - sy) * b.r * 0.55, 0);
                            r.outer.rotation.z = b.a;
                            r.outer.scale.set(unit * r.k * sx, unit * r.k * sy, unit * r.k);
                            const lift = Math.max(0, b.y - b.r - world.floor);
                            r.shadow.position.set(b.x, world.floor - 1, -900);
                            r.shadow.scale.set(b.r * 2.1 * (1 - Math.min(0.55, lift / 500)), b.r * 0.42, 1);
                            r.shadow.material.opacity = 0.9 - Math.min(0.75, lift / 420);
                        }
                    }["CritterFooter.useEffect.frame"]);
                    hvx *= 0.6;
                    hvy *= 0.6;
                    if (idleHops && !reduced && time > nextHop) {
                        nextHop = time + 3.5 + Math.random() * 3;
                        const resting = bodies.filter({
                            "CritterFooter.useEffect.frame.resting": (b)=>b.live && b.onFloor && !b.held
                        }["CritterFooter.useEffect.frame.resting"]);
                        const b = resting[Math.floor(Math.random() * resting.length)];
                        if (b) {
                            b.vy = 650 + Math.random() * 300;
                            b.va += (Math.random() - 0.5) * 5;
                        }
                    }
                    gl.render(scene, cam);
                    raf = requestAnimationFrame(frame);
                }
            }["CritterFooter.useEffect.frame"];
            const io = new IntersectionObserver({
                "CritterFooter.useEffect": ([en])=>{
                    onScreen = en.isIntersecting;
                    if (onScreen) watch();
                    if (onScreen && !raf) {
                        last = performance.now();
                        raf = requestAnimationFrame(frame);
                    }
                }
            }["CritterFooter.useEffect"], {
                threshold: [
                    0,
                    0.2,
                    0.4
                ]
            });
            io.observe(root);
            setReady(true);
            return ({
                "CritterFooter.useEffect": ()=>{
                    timers.forEach(clearTimeout);
                    cancelAnimationFrame(raf);
                    io.disconnect();
                    ro.disconnect();
                    window.removeEventListener("scroll", watch);
                    window.removeEventListener("resize", watch);
                    root.removeEventListener("pointermove", track);
                    root.removeEventListener("pointerleave", leave);
                    root.removeEventListener("pointerdown", grab);
                    window.removeEventListener("pointermove", dragMove);
                    window.removeEventListener("pointerup", release);
                    window.removeEventListener("pointercancel", release);
                    root.classList.remove("fcf-over", "fcf-grab");
                    scene.traverse({
                        "CritterFooter.useEffect": (o)=>{
                            const m = o;
                            m.geometry?.dispose();
                            const mat = m.material;
                            if (Array.isArray(mat)) mat.forEach({
                                "CritterFooter.useEffect": (x)=>x.dispose()
                            }["CritterFooter.useEffect"]);
                            else mat?.dispose();
                        }
                    }["CritterFooter.useEffect"]);
                    blob.dispose();
                    gl.dispose();
                    gl.forceContextLoss();
                    gl.domElement.remove();
                    if (audio) void audio.close();
                    setReady(false);
                }
            })["CritterFooter.useEffect"];
        }
    }["CritterFooter.useEffect"], [
        critters,
        gravity,
        bounce,
        wind,
        density,
        idleHops,
        curve
    ]);
    // ---- the wordmark fills the footer width ----
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "CritterFooter.useEffect": ()=>{
            const word = wordRef.current, root = rootRef.current;
            if (!word || !root) return;
            const fit = {
                "CritterFooter.useEffect.fit": ()=>{
                    word.style.fontSize = "100px";
                    const natural = word.scrollWidth;
                    if (natural > 0) word.style.fontSize = Math.max(40, 100 * root.clientWidth * 0.965 / natural) + "px";
                }
            }["CritterFooter.useEffect.fit"];
            fit();
            const ro = new ResizeObserver(fit);
            ro.observe(root);
            let alive = true;
            document.fonts?.ready.then({
                "CritterFooter.useEffect": ()=>{
                    if (alive) fit();
                }
            }["CritterFooter.useEffect"]).catch({
                "CritterFooter.useEffect": ()=>{}
            }["CritterFooter.useEffect"]);
            return ({
                "CritterFooter.useEffect": ()=>{
                    alive = false;
                    ro.disconnect();
                }
            })["CritterFooter.useEffect"];
        }
    }["CritterFooter.useEffect"], [
        wordmark
    ]);
    // ---- the arc: eased toward the scroll position, straight once the footer is all in ----
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "CritterFooter.useEffect": ()=>{
            const word = wordRef.current, root = rootRef.current;
            if (!word || !root || !curve || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            const glyphs = Array.from(word.querySelectorAll(".fcf-ch"));
            let bend = 1, raf = 0;
            const aim = {
                "CritterFooter.useEffect.aim": ()=>{
                    const r = root.getBoundingClientRect();
                    return bendFor(r.top, r.height, window.innerHeight);
                }
            }["CritterFooter.useEffect.aim"];
            const paint = {
                "CritterFooter.useEffect.paint": (w)=>{
                    glyphs.forEach({
                        "CritterFooter.useEffect.paint": (g, i)=>{
                            const a = arcFor(i, glyphs.length, w);
                            g.style.transform = w < 1e-3 ? "" : "translate(" + a.x.toFixed(4) + "em," + a.y.toFixed(4) + "em) rotate(" + a.deg.toFixed(2) + "deg)";
                        }
                    }["CritterFooter.useEffect.paint"]);
                }
            }["CritterFooter.useEffect.paint"];
            const tick = {
                "CritterFooter.useEffect.tick": ()=>{
                    raf = 0;
                    const goal = aim();
                    bend += (goal - bend) * 0.14;
                    if (Math.abs(goal - bend) < 1e-3) bend = goal;
                    paint(bend);
                    if (bend !== goal) raf = requestAnimationFrame(tick);
                }
            }["CritterFooter.useEffect.tick"];
            const kick = {
                "CritterFooter.useEffect.kick": ()=>{
                    if (!raf) raf = requestAnimationFrame(tick);
                }
            }["CritterFooter.useEffect.kick"];
            bend = aim();
            paint(bend);
            window.addEventListener("scroll", kick, {
                passive: true
            });
            window.addEventListener("resize", kick);
            return ({
                "CritterFooter.useEffect": ()=>{
                    cancelAnimationFrame(raf);
                    window.removeEventListener("scroll", kick);
                    window.removeEventListener("resize", kick);
                    glyphs.forEach({
                        "CritterFooter.useEffect": (g)=>g.style.transform = ""
                    }["CritterFooter.useEffect"]);
                }
            })["CritterFooter.useEffect"];
        }
    }["CritterFooter.useEffect"], [
        wordmark,
        curve
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        ref: rootRef,
        className: "fcf-root" + (className ? " " + className : ""),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                children: CSS
            }, void 0, false, {
                fileName: "[project]/components/CritterFooter.js",
                lineNumber: 951,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fcf-top",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "fcf-name",
                                children: name
                            }, void 0, false, {
                                fileName: "[project]/components/CritterFooter.js",
                                lineNumber: 954,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "fcf-tag",
                                children: tagline
                            }, void 0, false, {
                                fileName: "[project]/components/CritterFooter.js",
                                lineNumber: 955,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/CritterFooter.js",
                        lineNumber: 953,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "fcf-cols",
                        "aria-label": "Footer",
                        children: columns.map((col)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "fcf-ct",
                                        children: col.title
                                    }, void 0, false, {
                                        fileName: "[project]/components/CritterFooter.js",
                                        lineNumber: 960,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: "fcf-list",
                                        children: col.links.map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    className: "fcf-link",
                                                    href: l.href,
                                                    children: l.label
                                                }, void 0, false, {
                                                    fileName: "[project]/components/CritterFooter.js",
                                                    lineNumber: 964,
                                                    columnNumber: 21
                                                }, this)
                                            }, l.label, false, {
                                                fileName: "[project]/components/CritterFooter.js",
                                                lineNumber: 963,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/components/CritterFooter.js",
                                        lineNumber: 961,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, col.title, true, {
                                fileName: "[project]/components/CritterFooter.js",
                                lineNumber: 959,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/CritterFooter.js",
                        lineNumber: 957,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/CritterFooter.js",
                lineNumber: 952,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fcf-bottom",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: copyright
                    }, void 0, false, {
                        fileName: "[project]/components/CritterFooter.js",
                        lineNumber: 973,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "fcf-legal",
                        children: [
                            legal.map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    className: "fcf-link",
                                    href: l.href,
                                    children: l.label
                                }, l.label, false, {
                                    fileName: "[project]/components/CritterFooter.js",
                                    lineNumber: 976,
                                    columnNumber: 13
                                }, this)),
                            dropLabel ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "fcf-again",
                                onClick: ()=>dropRef.current(),
                                children: dropLabel
                            }, void 0, false, {
                                fileName: "[project]/components/CritterFooter.js",
                                lineNumber: 979,
                                columnNumber: 13
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/CritterFooter.js",
                        lineNumber: 974,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/CritterFooter.js",
                lineNumber: 972,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: wordRef,
                className: "fcf-word",
                "aria-label": wordmark,
                role: "img",
                children: Array.from(wordmark).map((ch, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "fcf-ch",
                        "aria-hidden": "true",
                        children: ch
                    }, i, false, {
                        fileName: "[project]/components/CritterFooter.js",
                        lineNumber: 985,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/CritterFooter.js",
                lineNumber: 983,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: stageRef,
                className: "fcf-stage" + (ready ? " fcf-ready" : ""),
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/components/CritterFooter.js",
                lineNumber: 988,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: hazeRef,
                className: "fcf-haze",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                        fileName: "[project]/components/CritterFooter.js",
                        lineNumber: 989,
                        columnNumber: 66
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                        fileName: "[project]/components/CritterFooter.js",
                        lineNumber: 989,
                        columnNumber: 71
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                        fileName: "[project]/components/CritterFooter.js",
                        lineNumber: 989,
                        columnNumber: 76
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/CritterFooter.js",
                lineNumber: 989,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "fcf-sr",
                children: "Six fuzzy creatures sit along the bottom of the footer. Drag them around, or click one to make it hop."
            }, void 0, false, {
                fileName: "[project]/components/CritterFooter.js",
                lineNumber: 990,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/CritterFooter.js",
        lineNumber: 950,
        columnNumber: 5
    }, this);
}
_s(CritterFooter, "0XPSk/uGPU75j9zp7ZRDQlZvqrI=");
_c = CritterFooter;
var _c;
__turbopack_context__.k.register(_c, "CritterFooter");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/Effects.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Effects
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
function Effects() {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Effects.useEffect": ()=>{
            const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
            const cleanups = [];
            // Custom cursor
            if (finePointer && !reduce) {
                const dot = document.createElement("div");
                const ring = document.createElement("div");
                dot.className = "cursor-dot";
                ring.className = "cursor-ring";
                document.body.append(dot, ring);
                document.documentElement.classList.add("has-cursor");
                let x = window.innerWidth / 2;
                let y = window.innerHeight / 2;
                let rx = x;
                let ry = y;
                let raf = 0;
                const onMove = {
                    "Effects.useEffect.onMove": (e)=>{
                        x = e.clientX;
                        y = e.clientY;
                        dot.style.transform = `translate(${x}px, ${y}px)`;
                        const target = e.target.closest?.("a, button, .index-row, .skill-col li");
                        ring.classList.toggle("hot", !!target);
                    }
                }["Effects.useEffect.onMove"];
                const loop = {
                    "Effects.useEffect.loop": ()=>{
                        rx += (x - rx) * 0.18;
                        ry += (y - ry) * 0.18;
                        ring.style.transform = `translate(${rx}px, ${ry}px)`;
                        raf = requestAnimationFrame(loop);
                    }
                }["Effects.useEffect.loop"];
                window.addEventListener("pointermove", onMove);
                raf = requestAnimationFrame(loop);
                cleanups.push({
                    "Effects.useEffect": ()=>{
                        window.removeEventListener("pointermove", onMove);
                        cancelAnimationFrame(raf);
                        dot.remove();
                        ring.remove();
                        document.documentElement.classList.remove("has-cursor");
                    }
                }["Effects.useEffect"]);
            }
            // Magnetic elements
            if (finePointer && !reduce) {
                document.querySelectorAll("[data-magnetic]").forEach({
                    "Effects.useEffect": (el)=>{
                        const strength = 0.3;
                        const move = {
                            "Effects.useEffect.move": (e)=>{
                                const r = el.getBoundingClientRect();
                                const dx = e.clientX - (r.left + r.width / 2);
                                const dy = e.clientY - (r.top + r.height / 2);
                                el.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`;
                            }
                        }["Effects.useEffect.move"];
                        const leave = {
                            "Effects.useEffect.leave": ()=>{
                                el.style.transform = "";
                            }
                        }["Effects.useEffect.leave"];
                        el.addEventListener("pointermove", move);
                        el.addEventListener("pointerleave", leave);
                        cleanups.push({
                            "Effects.useEffect": ()=>{
                                el.removeEventListener("pointermove", move);
                                el.removeEventListener("pointerleave", leave);
                            }
                        }["Effects.useEffect"]);
                    }
                }["Effects.useEffect"]);
            }
            return ({
                "Effects.useEffect": ()=>cleanups.forEach({
                        "Effects.useEffect": (fn)=>fn()
                    }["Effects.useEffect"])
            })["Effects.useEffect"];
        }
    }["Effects.useEffect"], []);
    return null;
}
_s(Effects, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = Effects;
var _c;
__turbopack_context__.k.register(_c, "Effects");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/Nav.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Nav
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$portfolio$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/portfolio.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const links = [
    {
        href: "#about",
        label: "About"
    },
    {
        href: "#work",
        label: "Work"
    },
    {
        href: "#experience",
        label: "Experience"
    },
    {
        href: "#skills",
        label: "Skills"
    },
    {
        href: "#contact",
        label: "Contact"
    }
];
function Nav() {
    _s();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [dark, setDark] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Nav.useEffect": ()=>{
            try {
                const saved = localStorage.getItem("nk-theme");
                if (saved) {
                    document.documentElement.setAttribute("data-theme", saved);
                }
                const isDark = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
                setDark(isDark);
            } catch (e) {}
        }
    }["Nav.useEffect"], []);
    function toggleTheme() {
        const next = dark ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        setDark(!dark);
        try {
            localStorage.setItem("nk-theme", next);
        } catch (e) {}
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "nav",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "nav-inner",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                    className: "brand",
                    href: "#top",
                    "aria-label": `${__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$portfolio$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].name} home`,
                    children: [
                        __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$portfolio$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].initials.charAt(0),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$portfolio$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].initials.charAt(1)
                        }, void 0, false, {
                            fileName: "[project]/components/Nav.js",
                            lineNumber: 43,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/Nav.js",
                    lineNumber: 41,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                    className: `nav-links ${open ? "open" : ""}`,
                    "aria-label": "Primary",
                    onClick: ()=>setOpen(false),
                    children: links.map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: l.href,
                            children: l.label
                        }, l.href, false, {
                            fileName: "[project]/components/Nav.js",
                            lineNumber: 48,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/components/Nav.js",
                    lineNumber: 46,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "nav-actions",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            className: "pill-btn hire-btn",
                            href: "#contact",
                            children: "Hire me"
                        }, void 0, false, {
                            fileName: "[project]/components/Nav.js",
                            lineNumber: 55,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "pill-btn",
                            onClick: toggleTheme,
                            "aria-label": "Toggle colour theme",
                            children: dark ? "Light" : "Dark"
                        }, void 0, false, {
                            fileName: "[project]/components/Nav.js",
                            lineNumber: 58,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "pill-btn menu-btn",
                            onClick: ()=>setOpen((o)=>!o),
                            "aria-expanded": open,
                            "aria-label": "Open menu",
                            children: open ? "Close" : "Menu"
                        }, void 0, false, {
                            fileName: "[project]/components/Nav.js",
                            lineNumber: 61,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/Nav.js",
                    lineNumber: 54,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/Nav.js",
            lineNumber: 40,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/Nav.js",
        lineNumber: 39,
        columnNumber: 5
    }, this);
}
_s(Nav, "E/adlJxYUoOTw4+IGZxzjamNUW4=");
_c = Nav;
var _c;
__turbopack_context__.k.register(_c, "Nav");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/Reveal.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Reveal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function Reveal({ children, delay = 0, as: Tag = "div", className = "", style, ...rest }) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Reveal.useEffect": ()=>{
            const el = ref.current;
            if (!el) return;
            const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            if (!("IntersectionObserver" in window) || reduce) {
                el.classList.add("in");
                return;
            }
            const io = new IntersectionObserver({
                "Reveal.useEffect": (entries)=>{
                    entries.forEach({
                        "Reveal.useEffect": (entry)=>{
                            if (entry.isIntersecting) {
                                el.classList.add("in");
                                io.disconnect();
                            }
                        }
                    }["Reveal.useEffect"]);
                }
            }["Reveal.useEffect"], {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            });
            io.observe(el);
            return ({
                "Reveal.useEffect": ()=>io.disconnect()
            })["Reveal.useEffect"];
        }
    }["Reveal.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Tag, {
        ref: ref,
        className: `reveal ${className}`.trim(),
        style: {
            transitionDelay: `${delay}ms`,
            ...style
        },
        ...rest,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/Reveal.js",
        lineNumber: 34,
        columnNumber: 5
    }, this);
}
_s(Reveal, "8uVE59eA/r6b92xF80p7sH8rXLk=");
_c = Reveal;
var _c;
__turbopack_context__.k.register(_c, "Reveal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/RoleRotator.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>RoleRotator
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function RoleRotator({ words }) {
    _s();
    const [i, setI] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [out, setOut] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RoleRotator.useEffect": ()=>{
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            const id = setInterval({
                "RoleRotator.useEffect.id": ()=>{
                    setOut(true);
                    setTimeout({
                        "RoleRotator.useEffect.id": ()=>{
                            setI({
                                "RoleRotator.useEffect.id": (n)=>(n + 1) % words.length
                            }["RoleRotator.useEffect.id"]);
                            setOut(false);
                        }
                    }["RoleRotator.useEffect.id"], 380);
                }
            }["RoleRotator.useEffect.id"], 2600);
            return ({
                "RoleRotator.useEffect": ()=>clearInterval(id)
            })["RoleRotator.useEffect"];
        }
    }["RoleRotator.useEffect"], [
        words.length
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "rotator",
        "aria-live": "off",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: `rotator-word ${out ? "out" : ""}`,
            children: words[i]
        }, void 0, false, {
            fileName: "[project]/components/RoleRotator.js",
            lineNumber: 24,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/RoleRotator.js",
        lineNumber: 23,
        columnNumber: 5
    }, this);
}
_s(RoleRotator, "CO9yuT1dTXdzmqQWkFKUrc3+klQ=");
_c = RoleRotator;
var _c;
__turbopack_context__.k.register(_c, "RoleRotator");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/ScrollProgress.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ScrollProgress
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function ScrollProgress() {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ScrollProgress.useEffect": ()=>{
            const nav = document.querySelector(".nav");
            let ticking = false;
            function update() {
                const h = document.documentElement;
                const max = h.scrollHeight - h.clientHeight;
                const p = max > 0 ? h.scrollTop / max : 0;
                document.documentElement.style.setProperty("--p", p.toFixed(4));
                if (nav) nav.classList.toggle("scrolled", h.scrollTop > 8);
                ticking = false;
            }
            function onScroll() {
                if (!ticking) {
                    requestAnimationFrame(update);
                    ticking = true;
                }
            }
            update();
            window.addEventListener("scroll", onScroll, {
                passive: true
            });
            window.addEventListener("resize", onScroll);
            return ({
                "ScrollProgress.useEffect": ()=>{
                    window.removeEventListener("scroll", onScroll);
                    window.removeEventListener("resize", onScroll);
                }
            })["ScrollProgress.useEffect"];
        }
    }["ScrollProgress.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "progress",
        "aria-hidden": "true"
    }, void 0, false, {
        fileName: "[project]/components/ScrollProgress.js",
        lineNumber: 36,
        columnNumber: 10
    }, this);
}
_s(ScrollProgress, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = ScrollProgress;
var _c;
__turbopack_context__.k.register(_c, "ScrollProgress");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/Spotlight.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Spotlight
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function Spotlight() {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Spotlight.useEffect": ()=>{
            const el = ref.current;
            const parent = el?.parentElement;
            if (!el || !parent || !window.matchMedia("(hover: hover)").matches) return;
            let frame = 0;
            function move(e) {
                cancelAnimationFrame(frame);
                frame = requestAnimationFrame({
                    "Spotlight.useEffect.move": ()=>{
                        const r = parent.getBoundingClientRect();
                        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
                        el.style.setProperty("--my", `${e.clientY - r.top}px`);
                    }
                }["Spotlight.useEffect.move"]);
            }
            parent.addEventListener("pointermove", move);
            return ({
                "Spotlight.useEffect": ()=>parent.removeEventListener("pointermove", move)
            })["Spotlight.useEffect"];
        }
    }["Spotlight.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: "spotlight",
        "aria-hidden": "true"
    }, void 0, false, {
        fileName: "[project]/components/Spotlight.js",
        lineNumber: 27,
        columnNumber: 10
    }, this);
}
_s(Spotlight, "8uVE59eA/r6b92xF80p7sH8rXLk=");
_c = Spotlight;
var _c;
__turbopack_context__.k.register(_c, "Spotlight");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/data/portfolio.js [app-client] (ecmascript)",((__turbopack_context__) => {


// All portfolio content lives here. Edit this file to update the site.
// Replace "#" links with real URLs.
__turbopack_context__.s([
    "about",
    ()=>about,
    "education",
    ()=>education,
    "experience",
    ()=>experience,
    "focus",
    ()=>focus,
    "profile",
    ()=>profile,
    "projects",
    ()=>projects,
    "skills",
    ()=>skills,
    "stats",
    ()=>stats
]);
const profile = {
    name: "Nimisha Kumari",
    initials: "NK",
    role: "Full-Stack Developer",
    tagline: "I build fast, accessible web products with Next.js, React, TypeScript and Node.js. B.Tech CSE (AI/ML) student open to Software Developer roles.",
    email: "nimishakum511@gmail.com",
    phone: "+91 89828 49203",
    phoneHref: "+918982849203",
    linkedin: "https://www.linkedin.com/in/nimisha-kumari-571669252",
    github: "https://github.com/Nimisha-15",
    location: "Bhopal, India"
};
const stats = [
    {
        value: "30%",
        label: "Less formatting time for content teams"
    },
    {
        value: "90%",
        label: "Content records under role-based access"
    },
    {
        value: "2+",
        label: "Production apps shipped"
    }
];
const about = [
    "I'm a full-stack developer who enjoys turning messy editorial workflows into clean, reliable software. At Sheryians Private Limited I built an admin blogging CMS from end to end, from the rich-text editor to REST APIs and cloud media storage.",
    "I also built MyGPT, an AI chat platform with JWT authentication, OpenAI integration and persistent conversations. I care about clear data models, secure endpoints and interfaces that stay fast as they grow."
];
const focus = [
    {
        title: "Frontend",
        text: "Next.js, React, TypeScript, responsive layouts"
    },
    {
        title: "Backend",
        text: "Node.js, Express, REST APIs, JWT, RBAC"
    },
    {
        title: "Cloud & AI",
        text: "AWS S3, ImageKit, OpenAI API"
    },
    {
        title: "Foundations",
        text: "Data structures, algorithms, OOP"
    }
];
const experience = [
    {
        role: "Full Stack Developer Intern",
        company: "Sheryians Private Limited",
        location: "Bhopal, India",
        period: "Jan 2026 – Mar 2026",
        points: [
            "Built a full-stack admin blogging CMS with Next.js 14, React 18, TypeScript and MongoDB, replacing manual publishing with one platform.",
            "Implemented a BlockNote rich-text editor with slash commands and media uploads, reducing formatting time by 30%.",
            "Developed content lifecycle management (draft, publish, edit, archive, delete) with role-based access control across 90% of content records.",
            "Added slug-based search, status filtering, infinite scroll and pagination, reducing content lookup time.",
            "Designed modular REST APIs and integrated AWS S3 for media storage, decoupling media handling from the application server.",
            "Deployed on Vercel and AWS, handling environment configuration and releases."
        ]
    }
];
const projects = [
    {
        title: "Sheryians Blog Platform",
        subtitle: "Admin CMS & public blog",
        stack: [
            "Next.js",
            "React",
            "TypeScript",
            "Node.js",
            "MongoDB",
            "AWS S3"
        ],
        points: [
            "Admin CMS for creating, editing, publishing, archiving and deleting posts.",
            "BlockNote editor with structured blocks, slash commands and media uploads.",
            "Full-text search, status filtering and infinite scrolling."
        ],
        live: "http://hire.sheryians.com/",
        github: "https://github.com/orgs/test-organization-sheryians/repositories?q=contributed-by%3A%40me",
        accent: "#7c9cff"
    },
    {
        title: "MyGPT",
        subtitle: "Full-stack AI platform",
        stack: [
            "React",
            "Node.js",
            "Express",
            "MongoDB",
            "OpenAI API",
            "ImageKit"
        ],
        points: [
            "Persistent, multi-turn AI conversations with streaming responses.",
            "JWT authentication protecting private chats and API endpoints.",
            "Rate limiting, token handling and ImageKit media offloading."
        ],
        live: "https://boxto.netlify.app/",
        github: "https://github.com/Nimisha-15/Own-gpt-Frontend",
        accent: "#5eead4"
    }
];
const skills = [
    {
        group: "Languages",
        items: [
            "JavaScript (ES6+)",
            "TypeScript",
            "Python",
            "SQL",
            "C",
            "C++"
        ]
    },
    {
        group: "Frontend",
        items: [
            "React.js",
            "Next.js",
            "HTML5",
            "CSS3",
            "Tailwind CSS",
            "Responsive Design"
        ]
    },
    {
        group: "Backend",
        items: [
            "Node.js",
            "Express.js",
            "REST APIs",
            "JWT",
            "RBAC",
            "CORS"
        ]
    },
    {
        group: "Databases",
        items: [
            "MongoDB",
            "Mongoose",
            "SQL"
        ]
    },
    {
        group: "Cloud & AI",
        items: [
            "AWS S3",
            "ImageKit",
            "OpenAI API",
            "Claude",
            "GitHub Copilot"
        ]
    },
    {
        group: "Tools",
        items: [
            "Git",
            "GitHub",
            "Postman",
            "Vercel",
            "OOP",
            "DSA"
        ]
    }
];
const education = [
    {
        title: "B.Tech in Computer Science & Engineering",
        detail: "Specialisation in AI & Machine Learning · Oriental College of Technology, Bhopal",
        highlight: "CGPA 7.7",
        period: "2023 – 2027"
    },
    {
        title: "Full Stack Internship Completion Certificate",
        detail: "Sheryians Coding School",
        highlight: "Full Stack",
        period: "Completed"
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=_1ndvt5d5lle0_._.js.map