/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-code-search{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-code-search *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-code-search .l{animation:pxi-code-search-l .95s}@keyframes pxi-code-search-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(-4px) rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateX(4px) rotate(14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translateX(-1.4px) rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-code-search .a{animation:pxi-code-search-a .95s}@keyframes pxi-code-search-a{0%,12%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateX(-1.8px) rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:none}64%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateX(-.8px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-code-search .b{animation:pxi-code-search-b .95s}@keyframes pxi-code-search-b{0%,38%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateX(1.8px) rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCodeSearch = forwardRef(function IconCodeSearch2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-code-search", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-code-search ${className}` : "pxi pxi-code-search",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M6 6L2.43 10.91A1 1 0 0 0 2.43 12.09L6 17" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M18 6L21.57 10.91A1 1 0 0 1 21.57 12.09L18 17" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M8.4 11a3 3 0 1 1 6 0a3 3 0 1 1 -6 0ZM13.6 13.2L15.4 15" })
        ]
      }
    )
  ] });
});
export {
  IconCodeSearch
};
