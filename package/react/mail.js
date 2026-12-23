/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-mail{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-mail *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mail .e{animation:pxi-mail-e .8s}@keyframes pxi-mail-e{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(1.6px)}46%{transform:translateY(1.6px)}62%{transform:translateY(1.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(-.8px) scale(1.02,.96)}88%{transform:translateY(.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mail .f{animation:pxi-mail-f .8s}@keyframes pxi-mail-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:scaleY(-.82)}44%{transform:scaleY(-.82);animation-timing-function:cubic-bezier(.55,0,1,.45)}64%{transform:scaleY(1.2);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:scaleY(.95)}}}.pxi-mail .f{transform-box:view-box;transform-origin:12px 4.8px}.pxi-mail .e{transform-box:view-box;transform-origin:12px 19.75px}[data-state=waiting]{--pxi-re:0;--pxi-wa:1;--pxi-wo:0;--pxi-do:0;--pxi-fa:0}[data-state=working]{--pxi-re:0;--pxi-wa:0;--pxi-wo:1;--pxi-do:0;--pxi-fa:0}[data-state=done]{--pxi-re:0;--pxi-wa:0;--pxi-wo:0;--pxi-do:1;--pxi-fa:0}[data-state=failed]{--pxi-re:0;--pxi-wa:0;--pxi-wo:0;--pxi-do:0;--pxi-fa:1}.pxi-mail .all,.pxi-mail .do,.pxi-mail .dofa,.pxi-mail .fa,.pxi-mail .wa,.pxi-mail .wo{opacity:0}svg.pxi-mail .all{opacity:calc(1 - var(--pxi-re,1))}svg.pxi-mail .do{opacity:var(--pxi-do,0)}svg.pxi-mail .dofa{opacity:calc(var(--pxi-do,0) + var(--pxi-fa,0))}svg.pxi-mail .fa{opacity:var(--pxi-fa,0)}svg.pxi-mail .wa{opacity:var(--pxi-wa,0)}svg.pxi-mail .wo{opacity:var(--pxi-wo,0)}.pxi-mail .q0{opacity:var(--pxi-re,1)}.pxi-mail .qd{stroke-dasharray:var(--d) var(--g)}.pxi-mail .qr{stroke-dasharray:0.78 0.22;stroke-dashoffset:.99}.pxi-mail :is(.qo,.qy,.qn){stroke-dasharray:1}.pxi-mail .f{transform-box:view-box;transform-origin:12px 6.1px}@media (prefers-reduced-motion:no-preference){.pxi-mail :is(.q0,.all,.do,.dofa,.fa,.wa,.wo){transition:opacity .18s}[data-state=working] .pxi-mail .qr{animation:pxi-mail-qr 1.9s linear infinite}@keyframes pxi-mail-qr{from{stroke-dashoffset:1.99}}:is([data-state=done],[data-state=failed]) .pxi-mail .qo{animation:pxi-mail-qo .42s cubic-bezier(.23,1,.32,1)}@keyframes pxi-mail-qo{from{stroke-dashoffset:0.22}}[data-state=done] .pxi-mail .qy{animation:pxi-mail-qy .34s cubic-bezier(.23,1,.32,1) .16s both}[data-state=failed] .pxi-mail .qn{animation:pxi-mail-qy .22s cubic-bezier(.23,1,.32,1) calc(.14s + var(--i)*110ms) both}@keyframes pxi-mail-qy{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}[data-state=working] .pxi-mail .f{animation:pxi-mail-wo-f 1.8s infinite}@keyframes pxi-mail-wo-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:scale(1,.45);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:scale(1,1)}100%{transform:scale(1,1)}}[data-state=done] .pxi-mail .z{animation:pxi-mail-do-z .75s}@keyframes pxi-mail-do-z{0%{transform:translateX(-5px) skewX(10deg);opacity:.2;animation-timing-function:cubic-bezier(.23,1,.32,1)}55%{transform:translateX(.9px) skewX(-3deg);opacity:1;animation-timing-function:cubic-bezier(.45,0,.2,1)}100%{transform:translateX(0) skewX(0deg)}}[data-state=failed] .pxi-mail .z{animation:pxi-mail-fa-z .62s}@keyframes pxi-mail-fa-z{0%{transform:translateX(3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}45%{transform:translateX(-1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}100%{transform:translateX(0)}}}[data-pxi-paused] .pxi-mail *{animation-play-state:paused!important}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMail = forwardRef(function IconMail2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-mail", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-mail ${className}` : "pxi pxi-mail",
        children: [
          /* @__PURE__ */ jsx("g", { className: "q0", children: /* @__PURE__ */ jsxs("g", { className: "e", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.25 8.75A4.5 4.5 0 0 1 6.75 4.25L17.25 4.25A4.5 4.5 0 0 1 21.75 8.75L21.75 15.25A4.5 4.5 0 0 1 17.25 19.75L6.75 19.75A4.5 4.5 0 0 1 2.25 15.25Z" }),
            /* @__PURE__ */ jsx("path", { className: "f", d: "M3.35 6.1L10.49 11.88A2.4 2.4 0 0 0 13.51 11.88L20.65 6.1" })
          ] }) }),
          /* @__PURE__ */ jsxs("g", { className: "z", children: [
            /* @__PURE__ */ jsx("path", { className: "wa qd", pathLength: "10", style: { "--d": "0.44", "--g": "0.56" }, d: "M2.25 8.75A4.5 4.5 0 0 1 6.75 4.25L17.25 4.25A4.5 4.5 0 0 1 21.75 8.75L21.75 15.25A4.5 4.5 0 0 1 17.25 19.75L6.75 19.75A4.5 4.5 0 0 1 2.25 15.25Z" }),
            /* @__PURE__ */ jsx("path", { className: "wo qr", pathLength: "1", d: "M2.25 8.75A4.5 4.5 0 0 1 6.75 4.25L17.25 4.25A4.5 4.5 0 0 1 21.75 8.75L21.75 15.25A4.5 4.5 0 0 1 17.25 19.75L6.75 19.75A4.5 4.5 0 0 1 2.25 15.25Z" }),
            /* @__PURE__ */ jsx("path", { className: "dofa qo", pathLength: "1", d: "M21.75 12.25V8.75A4.5 4.5 0 0 0 17.25 4.25H6.75A4.5 4.5 0 0 0 2.25 8.75V15.25A4.5 4.5 0 0 0 6.75 19.75H12.25" }),
            /* @__PURE__ */ jsx("g", { className: "all", children: /* @__PURE__ */ jsx("path", { className: "f", d: "M3.35 6.1L10.49 11.88A2.4 2.4 0 0 0 13.51 11.88L20.65 6.1" }) })
          ] }),
          /* @__PURE__ */ jsx("g", { className: "do", children: /* @__PURE__ */ jsx("path", { className: "qy", pathLength: "1", d: "M14.68 18.09L16.84 20.17A0.4 0.4 0 0 0 17.42 20.13L21.52 15.14" }) }),
          /* @__PURE__ */ jsxs("g", { className: "fa", children: [
            /* @__PURE__ */ jsx("path", { className: "qn", pathLength: "1", style: { "--i": "0" }, d: "M15.9 15.5L20.3 19.9" }),
            /* @__PURE__ */ jsx("path", { className: "qn", pathLength: "1", style: { "--i": "1" }, d: "M20.3 15.5L15.9 19.9" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconMail
};
