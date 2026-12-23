/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-message-search{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-message-search *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-message-search .l{animation:pxi-message-search-l .95s}@keyframes pxi-message-search-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translate(-8.4px,-6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translate(-2.4px,-6.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translate(-6px,-3.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translate(.5px,.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-message-search .a{animation:pxi-message-search-a .95s}@keyframes pxi-message-search-a{0%,20%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:scale(1.1,1.3)}50%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-message-search .b{animation:pxi-message-search-b .95s}@keyframes pxi-message-search-b{0%,50%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:scale(1.2,1.3)}78%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMessageSearch = forwardRef(function IconMessageSearch2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-message-search", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-message-search ${className}` : "pxi pxi-message-search",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M21.25 10.75L21.25 8A5 5 0 0 0 16.25 3L7.75 3A5 5 0 0 0 2.75 8L2.75 19.48A1.3 1.3 0 0 0 4.77 20.56L7.85 18.52A1.6 1.6 0 0 1 8.73 18.25L11.5 18.25" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M7 8.25H14.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M7 12H10.5" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M13.2 16.3a3.4 3.4 0 1 1 6.8 0a3.4 3.4 0 1 1 -6.8 0ZM19.05 18.75L21.45 21.15" })
        ]
      }
    )
  ] });
});
export {
  IconMessageSearch
};
