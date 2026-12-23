/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-rss{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-rss *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rss .d{animation:pxi-rss-d .85s}@keyframes pxi-rss-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(-2.4px) scale(.95,1.08);animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translateY(.3px) scale(1.25,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rss .a{animation:pxi-rss-a .85s}@keyframes pxi-rss-a{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,32%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}33%{opacity:1}56%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rss .b{animation:pxi-rss-b .85s}@keyframes pxi-rss-b{0%,5%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{stroke-dashoffset:-1;opacity:1}20.1%,46%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}47%{opacity:1}78%{stroke-dashoffset:0;opacity:1}}}.pxi-rss [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRss = forwardRef(function IconRss2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-rss", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-rss ${className}` : "pxi pxi-rss",
        children: [
          /* @__PURE__ */ jsx("path", { className: "d", d: "M4 18.75a1.25 1.25 0 1 1 2.5 0a1.25 1.25 0 1 1 -2.5 0ZM4.95 18.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM5.25 18.75L5.26 18.75" }),
          /* @__PURE__ */ jsx("path", { className: "a", pathLength: "1", d: "M4 11.25A8.75 8.75 0 0 1 12.75 20" }),
          /* @__PURE__ */ jsx("path", { className: "b", pathLength: "1", d: "M4 4A16 16 0 0 1 20 20" })
        ]
      }
    )
  ] });
});
export {
  IconRss
};
