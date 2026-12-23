/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-computer-use{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-computer-use *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-computer-use .c{animation:pxi-computer-use-c 1.05s}@keyframes pxi-computer-use-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translate(-7px,-4.6px)}32%{transform:translate(-7px,-4.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translate(1px,1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translate(0,0) scale(.78);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:scale(1.08)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-computer-use .m{animation:pxi-computer-use-m 1.05s}@keyframes pxi-computer-use-m{0%,60%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(.7px) scale(.97);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:translateY(-.2px)}94%{transform:none}}}.pxi-computer-use .c{transform-box:view-box;transform-origin:12.6px 10.6px}[data-state=waiting]{--pxi-re:0;--pxi-wa:1;--pxi-wo:0;--pxi-do:0;--pxi-fa:0}[data-state=working]{--pxi-re:0;--pxi-wa:0;--pxi-wo:1;--pxi-do:0;--pxi-fa:0}[data-state=done]{--pxi-re:0;--pxi-wa:0;--pxi-wo:0;--pxi-do:1;--pxi-fa:0}[data-state=failed]{--pxi-re:0;--pxi-wa:0;--pxi-wo:0;--pxi-do:0;--pxi-fa:1}.pxi-computer-use .all,.pxi-computer-use .do,.pxi-computer-use .dofa,.pxi-computer-use .fa,.pxi-computer-use .wa,.pxi-computer-use .wo{opacity:0}svg.pxi-computer-use .all{opacity:calc(1 - var(--pxi-re,1))}svg.pxi-computer-use .do{opacity:var(--pxi-do,0)}svg.pxi-computer-use .dofa{opacity:calc(var(--pxi-do,0) + var(--pxi-fa,0))}svg.pxi-computer-use .fa{opacity:var(--pxi-fa,0)}svg.pxi-computer-use .wa{opacity:var(--pxi-wa,0)}svg.pxi-computer-use .wo{opacity:var(--pxi-wo,0)}.pxi-computer-use .q0{opacity:var(--pxi-re,1)}.pxi-computer-use .qd{stroke-dasharray:var(--d) var(--g)}.pxi-computer-use .qr{stroke-dasharray:0.78 0.22;stroke-dashoffset:.99}.pxi-computer-use :is(.qo,.qy,.qn){stroke-dasharray:1}@media (prefers-reduced-motion:no-preference){.pxi-computer-use :is(.q0,.all,.do,.dofa,.fa,.wa,.wo){transition:opacity .18s}[data-state=working] .pxi-computer-use .qr{animation:pxi-computer-use-qr 1.9s linear infinite}@keyframes pxi-computer-use-qr{from{stroke-dashoffset:1.99}}:is([data-state=done],[data-state=failed]) .pxi-computer-use .qo{animation:pxi-computer-use-qo .42s cubic-bezier(.23,1,.32,1)}@keyframes pxi-computer-use-qo{from{stroke-dashoffset:0.22}}[data-state=done] .pxi-computer-use .qy{animation:pxi-computer-use-qy .34s cubic-bezier(.23,1,.32,1) .16s both}[data-state=failed] .pxi-computer-use .qn{animation:pxi-computer-use-qy .22s cubic-bezier(.23,1,.32,1) calc(.14s + var(--i)*110ms) both}@keyframes pxi-computer-use-qy{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}[data-state=working] .pxi-computer-use .c{animation:pxi-computer-use-wo-c 2.4s infinite}@keyframes pxi-computer-use-wo-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translate(-6.5px,-3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(-6.5px,-3px) scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:translate(-6.5px,-3px) scale(1);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translate(-1px,-5.5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:translate(-1px,-5.5px) scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translate(-1px,-5.5px) scale(1);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}100%{transform:none}}[data-state=done] .pxi-computer-use .c{animation:pxi-computer-use-do-c .62s}@keyframes pxi-computer-use-do-c{0%{transform:translate(-5px,-3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translate(.5px,.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}100%{transform:translate(0,0)}}[data-state=failed] .pxi-computer-use .c{animation:pxi-computer-use-fa-c .56s}@keyframes pxi-computer-use-fa-c{0%{animation-timing-function:ease-in-out}25%{transform:translateX(-1.2px);animation-timing-function:ease-in-out}50%{transform:translateX(1px);animation-timing-function:ease-in-out}75%{transform:translateX(-.5px);animation-timing-function:ease-in-out}100%{transform:translateX(0)}}}[data-pxi-paused] .pxi-computer-use *{animation-play-state:paused!important}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconComputerUse = forwardRef(function IconComputerUse2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-computer-use", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-computer-use ${className}` : "pxi pxi-computer-use",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "q0", children: [
            /* @__PURE__ */ jsx("path", { className: "m", d: "M9.5 17L6.25 17A4 4 0 0 1 2.25 13L2.25 7.5A4 4 0 0 1 6.25 3.5L17.75 3.5A4 4 0 0 1 21.75 7.5L21.75 10.5M6.5 20.5H9.5" }),
            /* @__PURE__ */ jsx("path", { className: "c", d: "M13.3 13.46A1.7 1.7 0 0 1 15.47 11.27L19.47 12.72A0.87 0.87 0 0 1 19.5 14.35L17.79 15.04A1 1 0 0 0 17.24 15.59L16.5 17.4A0.93 0.93 0 0 1 14.77 17.37Z" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "wa qd", pathLength: "6.46", style: { "--d": "0.46", "--g": "0.54" }, d: "M9.5 17L6.25 17A4 4 0 0 1 2.25 13L2.25 7.5A4 4 0 0 1 6.25 3.5L17.75 3.5A4 4 0 0 1 21.75 7.5L21.75 10.5" }),
          /* @__PURE__ */ jsx("path", { className: "wo qr", pathLength: "1", d: "M9.5 17L6.25 17A4 4 0 0 1 2.25 13L2.25 7.5A4 4 0 0 1 6.25 3.5L17.75 3.5A4 4 0 0 1 21.75 7.5L21.75 10.5" }),
          /* @__PURE__ */ jsx("path", { className: "dofa qo", pathLength: "1", d: "M9.5 17L6.25 17A4 4 0 0 1 2.25 13L2.25 7.5A4 4 0 0 1 6.25 3.5L17.75 3.5A4 4 0 0 1 21.75 7.5L21.75 10.5" }),
          /* @__PURE__ */ jsx("g", { className: "all", children: /* @__PURE__ */ jsx("path", { d: "M6.5 20.5H9.5" }) }),
          /* @__PURE__ */ jsx("g", { className: "all", children: /* @__PURE__ */ jsx("path", { className: "c", d: "M13.3 13.46A1.7 1.7 0 0 1 15.47 11.27L19.47 12.72A.87 .87 0 0 1 19.5 14.35L17.79 15.04A1 1 0 0 0 17.24 15.59L16.5 17.4A.93 .93 0 0 1 14.77 17.37Z" }) }),
          /* @__PURE__ */ jsx("g", { className: "do", children: /* @__PURE__ */ jsx("path", { className: "qy", pathLength: "1", d: "M5.84 10.37L7.74 12.2A0.4 0.4 0 0 0 8.32 12.16L11.96 7.73" }) }),
          /* @__PURE__ */ jsxs("g", { className: "fa", children: [
            /* @__PURE__ */ jsx("path", { className: "qn", pathLength: "1", style: { "--i": "0" }, d: "M6.7 8.1L10.7 12.1" }),
            /* @__PURE__ */ jsx("path", { className: "qn", pathLength: "1", style: { "--i": "1" }, d: "M10.7 8.1L6.7 12.1" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconComputerUse
};
