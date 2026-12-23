/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-voice-mode{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-voice-mode *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-voice-mode .b{animation:pxi-voice-mode-wave .7s ease-in-out calc(var(--i)*60ms)}@keyframes pxi-voice-mode-wave{40%{transform:scaleY(.3)}75%{transform:scaleY(1.15)}}:is([data-working],[aria-busy=true]) .pxi-voice-mode .b{animation:pxi-voice-mode-wave .9s ease-in-out calc(var(--i)*70ms) infinite}}[data-pxi-paused] .pxi-voice-mode *{animation-play-state:paused!important}[data-state=waiting]{--pxi-re:0;--pxi-wa:1;--pxi-wo:0;--pxi-do:0;--pxi-fa:0}[data-state=working]{--pxi-re:0;--pxi-wa:0;--pxi-wo:1;--pxi-do:0;--pxi-fa:0}[data-state=done]{--pxi-re:0;--pxi-wa:0;--pxi-wo:0;--pxi-do:1;--pxi-fa:0}[data-state=failed]{--pxi-re:0;--pxi-wa:0;--pxi-wo:0;--pxi-do:0;--pxi-fa:1}.pxi-voice-mode .do,.pxi-voice-mode .dofa,.pxi-voice-mode .fa,.pxi-voice-mode .wa,.pxi-voice-mode .wo{opacity:0}svg.pxi-voice-mode .do{opacity:var(--pxi-do,0)}svg.pxi-voice-mode .dofa{opacity:calc(var(--pxi-do,0) + var(--pxi-fa,0))}svg.pxi-voice-mode .fa{opacity:var(--pxi-fa,0)}svg.pxi-voice-mode .wa{opacity:var(--pxi-wa,0)}svg.pxi-voice-mode .wo{opacity:var(--pxi-wo,0)}.pxi-voice-mode .q0{opacity:var(--pxi-re,1)}.pxi-voice-mode .qd{stroke-dasharray:var(--d) var(--g)}.pxi-voice-mode .qr{stroke-dasharray:0.78 0.22;stroke-dashoffset:.99}.pxi-voice-mode :is(.qo,.qy,.qn){stroke-dasharray:1}@media (prefers-reduced-motion:no-preference){.pxi-voice-mode :is(.q0,.do,.dofa,.fa,.wa,.wo){transition:opacity .18s}[data-state=working] .pxi-voice-mode .qr{animation:pxi-voice-mode-qr 1.9s linear infinite}@keyframes pxi-voice-mode-qr{from{stroke-dashoffset:1.99}}:is([data-state=done],[data-state=failed]) .pxi-voice-mode .qo{animation:pxi-voice-mode-qo .42s cubic-bezier(.23,1,.32,1)}@keyframes pxi-voice-mode-qo{from{stroke-dashoffset:0.22}}[data-state=done] .pxi-voice-mode .qy{animation:pxi-voice-mode-qy .34s cubic-bezier(.23,1,.32,1) .16s both}[data-state=failed] .pxi-voice-mode .qn{animation:pxi-voice-mode-qy .22s cubic-bezier(.23,1,.32,1) calc(.14s + var(--i)*110ms) both}@keyframes pxi-voice-mode-qy{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}[data-state=working] .pxi-voice-mode .b{animation:pxi-voice-mode-wo-b .9s calc(var(--i)*90ms) infinite}@keyframes pxi-voice-mode-wo-b{0%{animation-timing-function:ease-in-out}30%{transform:scale(1,1.5);animation-timing-function:ease-in-out}65%{transform:scale(1,.6);animation-timing-function:ease-in-out}100%{transform:scale(1,1)}}[data-state=done] .pxi-voice-mode .e{animation:pxi-voice-mode-do-e .56s calc(var(--i)*60ms)}@keyframes pxi-voice-mode-do-e{0%{transform:scale(1,.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(1,1.25);animation-timing-function:cubic-bezier(.45,0,.2,1)}100%{transform:scale(1,1)}}[data-state=failed] .pxi-voice-mode .e{animation:pxi-voice-mode-fa-e .56s calc(var(--i)*60ms)}@keyframes pxi-voice-mode-fa-e{0%{transform:scale(1,1.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1,.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}100%{transform:scale(1,1)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconVoiceMode = forwardRef(function IconVoiceMode2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-voice-mode", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-voice-mode ${className}` : "pxi pxi-voice-mode",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "q0", children: [
            /* @__PURE__ */ jsx("path", { d: "M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z" }),
            /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "0" }, d: "M7 11L7 13" }),
            /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "1" }, d: "M9.5 9.5L9.5 14.5" }),
            /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "2" }, d: "M12 7.5L12 16.5" }),
            /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "3" }, d: "M14.5 9.5L14.5 14.5" }),
            /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "4" }, d: "M17 11L17 13" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "wa qd", pathLength: "10", style: { "--d": "0.45", "--g": "0.55" }, d: "M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z" }),
          /* @__PURE__ */ jsx("path", { className: "wo qr", pathLength: "1", d: "M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z" }),
          /* @__PURE__ */ jsx("path", { className: "dofa qo", pathLength: "1", d: "M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z" }),
          /* @__PURE__ */ jsx("g", { className: "wa", children: /* @__PURE__ */ jsx("path", { d: "M7.2 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7.5 12L7.51 12M11.7 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 12L12.01 12M16.2 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM16.5 12L16.51 12" }) }),
          /* @__PURE__ */ jsxs("g", { className: "wo", children: [
            /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "0" }, d: "M7 11L7 13" }),
            /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "1" }, d: "M9.5 9.5L9.5 14.5" }),
            /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "2" }, d: "M12 7.5L12 16.5" }),
            /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "3" }, d: "M14.5 9.5L14.5 14.5" }),
            /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "4" }, d: "M17 11L17 13" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "dofa", children: [
            /* @__PURE__ */ jsx("path", { className: "e", style: { "--i": "0" }, d: "M6.75 10.75V13.25" }),
            /* @__PURE__ */ jsx("path", { className: "e", style: { "--i": "1" }, d: "M9.5 8.75V15.25" })
          ] }),
          /* @__PURE__ */ jsx("g", { className: "do", children: /* @__PURE__ */ jsx("path", { className: "qy", pathLength: "1", d: "M12.24 12.32L14.14 14.15A0.4 0.4 0 0 0 14.72 14.11L18.36 9.69" }) }),
          /* @__PURE__ */ jsxs("g", { className: "fa", children: [
            /* @__PURE__ */ jsx("path", { className: "qn", pathLength: "1", style: { "--i": "0" }, d: "M13.4 9.9L17.6 14.1" }),
            /* @__PURE__ */ jsx("path", { className: "qn", pathLength: "1", style: { "--i": "1" }, d: "M17.6 9.9L13.4 14.1" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconVoiceMode
};
