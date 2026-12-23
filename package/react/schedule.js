/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-schedule{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-schedule *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-schedule .g{animation:pxi-schedule-ring .55s linear}@keyframes pxi-schedule-ring{10%{transform:rotate(9deg)}25%{transform:rotate(-9deg)}40%{transform:rotate(7deg)}55%{transform:rotate(-6deg)}70%{transform:rotate(3deg)}85%{transform:rotate(-1deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-schedule .h{animation:pxi-schedule-spin .65s cubic-bezier(.23,1,.32,1)}@keyframes pxi-schedule-spin{from{transform:rotate(-1turn)}}}.pxi-schedule .g{transform-box:view-box;transform-origin:12px 12.5px}.pxi-schedule .h{transform-box:view-box;transform-origin:12px 12.5px}[data-state=waiting]{--pxi-re:0;--pxi-wa:1;--pxi-wo:0;--pxi-do:0;--pxi-fa:0}[data-state=working]{--pxi-re:0;--pxi-wa:0;--pxi-wo:1;--pxi-do:0;--pxi-fa:0}[data-state=done]{--pxi-re:0;--pxi-wa:0;--pxi-wo:0;--pxi-do:1;--pxi-fa:0}[data-state=failed]{--pxi-re:0;--pxi-wa:0;--pxi-wo:0;--pxi-do:0;--pxi-fa:1}.pxi-schedule .all,.pxi-schedule .do,.pxi-schedule .dofa,.pxi-schedule .fa,.pxi-schedule .wa,.pxi-schedule .wo{opacity:0}svg.pxi-schedule .all{opacity:calc(1 - var(--pxi-re,1))}svg.pxi-schedule .do{opacity:var(--pxi-do,0)}svg.pxi-schedule .dofa{opacity:calc(var(--pxi-do,0) + var(--pxi-fa,0))}svg.pxi-schedule .fa{opacity:var(--pxi-fa,0)}svg.pxi-schedule .wa{opacity:var(--pxi-wa,0)}svg.pxi-schedule .wo{opacity:var(--pxi-wo,0)}.pxi-schedule .q0{opacity:var(--pxi-re,1)}.pxi-schedule .qd{stroke-dasharray:var(--d) var(--g)}.pxi-schedule .qr{stroke-dasharray:0.78 0.22;stroke-dashoffset:.99}.pxi-schedule :is(.qo,.qy,.qn){stroke-dasharray:1}.pxi-schedule .h{transform-box:view-box;transform-origin:12px 12.75px}.pxi-schedule .m{transform-box:view-box;transform-origin:12px 12.75px}@media (prefers-reduced-motion:no-preference){.pxi-schedule :is(.q0,.all,.do,.dofa,.fa,.wa,.wo){transition:opacity .18s}[data-state=working] .pxi-schedule .qr{animation:pxi-schedule-qr 1.9s linear infinite}@keyframes pxi-schedule-qr{from{stroke-dashoffset:1.99}}:is([data-state=done],[data-state=failed]) .pxi-schedule .qo{animation:pxi-schedule-qo .42s cubic-bezier(.23,1,.32,1)}@keyframes pxi-schedule-qo{from{stroke-dashoffset:0.22}}[data-state=done] .pxi-schedule .qy{animation:pxi-schedule-qy .34s cubic-bezier(.23,1,.32,1) .16s both}[data-state=failed] .pxi-schedule .qn{animation:pxi-schedule-qy .22s cubic-bezier(.23,1,.32,1) calc(.14s + var(--i)*110ms) both}@keyframes pxi-schedule-qy{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}[data-state=working] .pxi-schedule .h{animation:pxi-schedule-wo-h 1.9s infinite}@keyframes pxi-schedule-wo-h{0%{animation-timing-function:linear}100%{transform:rotate(360deg)}}[data-state=working] .pxi-schedule .m{animation:pxi-schedule-wo-m 9.5s infinite}@keyframes pxi-schedule-wo-m{0%{animation-timing-function:linear}100%{transform:rotate(360deg)}}[data-state=done] .pxi-schedule .z{animation:pxi-schedule-do-z .8s}@keyframes pxi-schedule-do-z{0%{animation-timing-function:ease-in-out}14%{transform:rotate(-9deg);animation-timing-function:ease-in-out}28%{transform:rotate(8deg);animation-timing-function:ease-in-out}42%{transform:rotate(-7deg);animation-timing-function:ease-in-out}56%{transform:rotate(5deg);animation-timing-function:ease-in-out}70%{transform:rotate(-3deg);animation-timing-function:ease-in-out}100%{transform:rotate(0deg)}}[data-state=failed] .pxi-schedule .z{animation:pxi-schedule-fa-z .62s}@keyframes pxi-schedule-fa-z{0%{transform:scale(1.05);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(.93,.95);animation-timing-function:cubic-bezier(.45,0,.2,1)}100%{transform:scale(1)}}}[data-pxi-paused] .pxi-schedule *{animation-play-state:paused!important}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSchedule = forwardRef(function IconSchedule2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-schedule", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsxs(
      "svg",
      {
        ref,
        viewBox: "0 0 24 24",
        width: size,
        height: size,
        fill: "none",
        stroke: "currentColor",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": named ? void 0 : true,
        role: named ? "img" : void 0,
        ...props,
        "data-pxi-still": still ? "" : void 0,
        className: className ? `pxi pxi-schedule ${className}` : "pxi pxi-schedule",
        children: [
          /* @__PURE__ */ jsx("g", { className: "q0", children: /* @__PURE__ */ jsxs("g", { className: "g", children: [
            /* @__PURE__ */ jsx("path", { d: "M3.75 12.75a8.25 8.25 0 1 1 16.5 0a8.25 8.25 0 1 1 -16.5 0ZM6.2 18.6L4.25 20.75M17.8 18.6L19.75 20.75M2.5 5.75L5.5 2.9M21.5 5.75L18.5 2.9" }),
            /* @__PURE__ */ jsx("path", { className: "h", d: "M12 8.25V12.75L14.9 14.5" })
          ] }) }),
          /* @__PURE__ */ jsxs("g", { className: "z", children: [
            /* @__PURE__ */ jsxs("g", { className: "all", children: [
              /* @__PURE__ */ jsx("path", { d: "M6.2 18.6L4.25 20.75M17.8 18.6L19.75 20.75" }),
              /* @__PURE__ */ jsx("path", { className: "r", d: "M2.5 5.75L5.5 2.9M21.5 5.75L18.5 2.9" })
            ] }),
            /* @__PURE__ */ jsx("path", { className: "wa qd", pathLength: "8", style: { "--d": "0.46", "--g": "0.54" }, d: "M3.75 12.75a8.25 8.25 0 1 1 16.5 0a8.25 8.25 0 1 1 -16.5 0Z" }),
            /* @__PURE__ */ jsx("path", { className: "wo qr", pathLength: "1", d: "M3.75 12.75a8.25 8.25 0 1 1 16.5 0a8.25 8.25 0 1 1 -16.5 0Z" }),
            /* @__PURE__ */ jsx("path", { className: "dofa qo", pathLength: "1", d: "M3.75 12.75a8.25 8.25 0 1 1 16.5 0a8.25 8.25 0 1 1 -16.5 0Z" })
          ] }),
          /* @__PURE__ */ jsx("g", { className: "wa", children: /* @__PURE__ */ jsx("path", { d: "M12 8.75V12.75L14.9 14.5" }) }),
          /* @__PURE__ */ jsxs("g", { className: "wo", children: [
            /* @__PURE__ */ jsx("path", { className: "h", d: "M12 12.75V8" }),
            /* @__PURE__ */ jsx("path", { className: "m", d: "M12 12.75H14.9" })
          ] }),
          /* @__PURE__ */ jsx("g", { className: "do", children: /* @__PURE__ */ jsx("path", { className: "qy", pathLength: "1", d: "M8.04 13.12L10.59 15.57A0.4 0.4 0 0 0 11.17 15.54L15.96 9.71" }) }),
          /* @__PURE__ */ jsxs("g", { className: "fa", children: [
            /* @__PURE__ */ jsx("path", { className: "qn", pathLength: "1", style: { "--i": "0" }, d: "M9.5 10.25L14.5 15.25" }),
            /* @__PURE__ */ jsx("path", { className: "qn", pathLength: "1", style: { "--i": "1" }, d: "M14.5 10.25L9.5 15.25" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconSchedule
};
