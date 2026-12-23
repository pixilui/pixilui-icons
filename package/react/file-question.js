/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-file-question{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-file-question *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-question .p{animation:pxi-file-question-p 1s}@keyframes pxi-file-question-p{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:rotate(12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-question .q{animation:pxi-file-question-q 1s}@keyframes pxi-file-question-q{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-26deg) scale(1.12);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:rotate(28deg) scale(1.12);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-file-question .p{transform-box:view-box;transform-origin:12px 21.5px}.pxi-file-question .q{transform-box:view-box;transform-origin:12px 17px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFileQuestion = forwardRef(function IconFileQuestion2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-file-question", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-file-question ${className}` : "pxi pxi-file-question",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "p", children: [
            /* @__PURE__ */ jsx("path", { d: "M4.25 6.75A4.25 4.25 0 0 1 8.5 2.5L12.75 2.5A1.2 1.2 0 0 1 13.6 2.85L19.4 8.65A1.2 1.2 0 0 1 19.75 9.5L19.75 17.25A4.25 4.25 0 0 1 15.5 21.5L8.5 21.5A4.25 4.25 0 0 1 4.25 17.25Z" }),
            /* @__PURE__ */ jsx("path", { className: "f", d: "M13.25 2.75L13.25 7A2 2 0 0 0 15.25 9L19.5 9" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "q", children: [
            /* @__PURE__ */ jsx("path", { d: "M9.9 13.2A2.15 2.15 0 1 1 12.9 15.2C12.3 15.45 12 15.8 12 16.3" }),
            /* @__PURE__ */ jsx("path", { d: "M11.7 18.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 18.75L12.01 18.75" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconFileQuestion
};
