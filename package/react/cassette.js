/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-cassette{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cassette *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cassette .c{animation:pxi-cassette-c 1.05s}@keyframes pxi-cassette-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:rotate(-11deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cassette .a{animation:pxi-cassette-a 1.05s}@keyframes pxi-cassette-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(-60deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(560deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:rotate(536deg)}100%{transform:rotate(540deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cassette .b{animation:pxi-cassette-b 1.05s}@keyframes pxi-cassette-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(-60deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(556deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}92%{transform:rotate(536deg)}100%{transform:rotate(540deg)}}}.pxi-cassette .c{transform-box:view-box;transform-origin:12px 12px}.pxi-cassette .a{transform-box:view-box;transform-origin:8.4px 13.5px}.pxi-cassette .b{transform-box:view-box;transform-origin:15.6px 13.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCassette = forwardRef(function IconCassette2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-cassette", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-cassette ${className}` : "pxi pxi-cassette",
        children: /* @__PURE__ */ jsxs("g", { className: "c", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.25 8A3.5 3.5 0 0 1 5.75 4.5L18.25 4.5A3.5 3.5 0 0 1 21.75 8L21.75 16A3.5 3.5 0 0 1 18.25 19.5L5.75 19.5A3.5 3.5 0 0 1 2.25 16Z" }),
          /* @__PURE__ */ jsx("path", { d: "M6.5 8H17.5" }),
          /* @__PURE__ */ jsx("path", { d: "M5 13.5A2.9 2.9 0 0 1 7.9 10.6L16.1 10.6A2.9 2.9 0 0 1 19 13.5L19 13.5A2.9 2.9 0 0 1 16.1 16.4L7.9 16.4A2.9 2.9 0 0 1 5 13.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M8.4 12.7L8.4 14.3M7.6 13.5L9.2 13.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M15.6 12.7L15.6 14.3M14.8 13.5L16.4 13.5" })
        ] })
      }
    )
  ] });
});
export {
  IconCassette
};
