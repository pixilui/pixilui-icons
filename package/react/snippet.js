/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-snippet{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-snippet *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-snippet .c{animation:pxi-snippet-c 1.05s}@keyframes pxi-snippet-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(.8px) scale(.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translateY(-3.4px) scale(1.12);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translateY(-3px) scale(1.1);animation-timing-function:cubic-bezier(.55,0,1,.45)}78%{transform:translateY(.5px) scale(.97);animation-timing-function:cubic-bezier(.23,1,.32,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-snippet .f{animation:pxi-snippet-f 1.05s}@keyframes pxi-snippet-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(1.03)}36%{transform:scale(1.03);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:scale(.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-snippet .l{animation:pxi-snippet-l 1.05s}@keyframes pxi-snippet-l{0%,20%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translateX(-.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-snippet .r{animation:pxi-snippet-r 1.05s}@keyframes pxi-snippet-r{0%,20%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translateX(.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-snippet .s{animation:pxi-snippet-s 1.05s}@keyframes pxi-snippet-s{0%,20%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:rotate(14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSnippet = forwardRef(function IconSnippet2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-snippet", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-snippet ${className}` : "pxi pxi-snippet",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M3 7.75V7A4 4 0 0 1 7 3H8M11 3H13M16 3H17A4 4 0 0 1 21 7V8M21 11V13M21 16V17A4 4 0 0 1 17 21H16M13 21H11M8 21H7A4 4 0 0 1 3 17V16M3 13V11" }),
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { className: "l", d: "M9.4 9.5L7.18 11.72A0.4 0.4 0 0 0 7.18 12.28L9.4 14.5" }),
            /* @__PURE__ */ jsx("path", { className: "s", d: "M13 8.5L11 15.5" }),
            /* @__PURE__ */ jsx("path", { className: "r", d: "M14.6 9.5L16.82 11.72A0.4 0.4 0 0 1 16.82 12.28L14.6 14.5" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconSnippet
};
