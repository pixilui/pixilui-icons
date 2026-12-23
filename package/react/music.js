/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-music{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-music *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-music .m{animation:pxi-music-m .85s}@keyframes pxi-music-m{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(.5px) rotate(2deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateY(-2.2px) rotate(-9deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translateY(.5px) rotate(-3deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(-1.7px) rotate(7deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}76%{transform:translateY(.4px) rotate(2deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:none}}}.pxi-music .m{transform-box:view-box;transform-origin:12px 20.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMusic = forwardRef(function IconMusic2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-music", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-music ${className}` : "pxi pxi-music",
        children: /* @__PURE__ */ jsxs("g", { className: "m", children: [
          /* @__PURE__ */ jsx("path", { d: "M3 17.75A3 3 0 1 1 9 17.75A3 3 0 1 1 3 17.75Z" }),
          /* @__PURE__ */ jsx("path", { d: "M14.25 15.75A3 3 0 1 1 20.25 15.75A3 3 0 1 1 14.25 15.75Z" }),
          /* @__PURE__ */ jsx("path", { d: "M9 17.75V6.6A1.75 1.75 0 0 1 10.4 4.9L18.2 3.3A1.7 1.7 0 0 1 20.25 5V15.75M9 9.5L20.25 7.25" })
        ] })
      }
    )
  ] });
});
export {
  IconMusic
};
