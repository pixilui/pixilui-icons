/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-constellation{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-constellation *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-constellation .l{animation:pxi-constellation-l 1.1s}@keyframes pxi-constellation-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,28%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}29%{opacity:1}66%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-constellation .s{animation:pxi-constellation-s .7s calc(var(--i)*90ms)}@keyframes pxi-constellation-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1.2)}80%{transform:scale(.92)}100%{transform:scale(1)}}}.pxi-constellation [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconConstellation = forwardRef(function IconConstellation2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-constellation", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-constellation ${className}` : "pxi pxi-constellation",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M5.6 17.1L8.4 10.4" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M10.9 9.2L14.4 11.2" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M17.2 10.9L19 6.2" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M15.6 13.9L16 17.6" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "0" }, d: "M3.3 18.75a1.6 1.6 0 1 1 3.2 0a1.6 1.6 0 1 1 -3.2 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "1" }, d: "M7.5 8.6a1.6 1.6 0 1 1 3.2 0a1.6 1.6 0 1 1 -3.2 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "2" }, d: "M14.2 12.1a1.6 1.6 0 1 1 3.2 0a1.6 1.6 0 1 1 -3.2 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "3" }, d: "M18.15 4.5a1.6 1.6 0 1 1 3.2 0a1.6 1.6 0 1 1 -3.2 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "4" }, d: "M14.65 19.4a1.6 1.6 0 1 1 3.2 0a1.6 1.6 0 1 1 -3.2 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconConstellation
};
