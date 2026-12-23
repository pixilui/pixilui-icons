/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-file-check{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-file-check *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-check .p{animation:pxi-file-check-p .7s}@keyframes pxi-file-check-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(-1.1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translateY(.8px) scale(1.03,.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(.99,1.02)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-check .f{animation:pxi-file-check-f .7s}@keyframes pxi-file-check-f{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(.7)}78%{transform:scale(1.06)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-check .c{animation:pxi-file-check-c .7s}@keyframes pxi-file-check-c{0%{stroke-dashoffset:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{stroke-dashoffset:-1;opacity:1}21%,36%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}37%{opacity:1}70%{stroke-dashoffset:0}}}.pxi-file-check [pathLength]{stroke-dasharray:1}.pxi-file-check .p{transform-box:view-box;transform-origin:12px 21.5px}.pxi-file-check .f{transform-box:view-box;transform-origin:16.5px 5.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFileCheck = forwardRef(function IconFileCheck2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-file-check", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-file-check ${className}` : "pxi pxi-file-check",
        children: /* @__PURE__ */ jsxs("g", { className: "p", children: [
          /* @__PURE__ */ jsx("path", { d: "M4.25 6.75A4.25 4.25 0 0 1 8.5 2.5L12.75 2.5A1.2 1.2 0 0 1 13.6 2.85L19.4 8.65A1.2 1.2 0 0 1 19.75 9.5L19.75 17.25A4.25 4.25 0 0 1 15.5 21.5L8.5 21.5A4.25 4.25 0 0 1 4.25 17.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M13.25 2.75L13.25 7A2 2 0 0 0 15.25 9L19.5 9" }),
          /* @__PURE__ */ jsx("path", { className: "c", pathLength: "1", d: "M8.3 15.1L10.68 17.39A0.3 0.3 0 0 0 11.11 17.38L15.7 12.4" })
        ] })
      }
    )
  ] });
});
export {
  IconFileCheck
};
