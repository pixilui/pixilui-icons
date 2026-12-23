/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-mail-search{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-mail-search *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mail-search .l{animation:pxi-mail-search-l 1.05s}@keyframes pxi-mail-search-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translate(-10.5px,-1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translate(-8px,-8.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translate(-1px,-8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translate(.6px,.6px)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mail-search .f{animation:pxi-mail-search-f 1.05s}@keyframes pxi-mail-search-f{0%,28%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translateY(1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMailSearch = forwardRef(function IconMailSearch2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-mail-search", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-mail-search ${className}` : "pxi pxi-mail-search",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "m", children: [
            /* @__PURE__ */ jsx("path", { d: "M11 19.75L6.75 19.75A4.5 4.5 0 0 1 2.25 15.25L2.25 8.75A4.5 4.5 0 0 1 6.75 4.25L17.25 4.25A4.5 4.5 0 0 1 21.75 8.75L21.75 11.25" }),
            /* @__PURE__ */ jsx("path", { className: "f", d: "M3.1 6.6L10.58 12.07A2.4 2.4 0 0 0 13.42 12.07L20.9 6.6" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M13.1 16.6a3.5 3.5 0 1 1 7 0a3.5 3.5 0 1 1 -7 0ZM19.12 19.12L21.52 21.52" })
        ]
      }
    )
  ] });
});
export {
  IconMailSearch
};
