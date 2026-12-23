/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-mute{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-mute *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is([data-state=muted],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-mute .x{animation:pxi-draw .32s cubic-bezier(.55,0,1,.45) both}:is([data-state=muted],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-mute .m{animation:pxi-mute-shake .45s ease-in-out .25s}@keyframes pxi-mute-shake{20%{transform:translateX(-1.6px) rotate(-3deg)}40%{transform:translateX(1.4px) rotate(2deg)}60%{transform:translateX(-.9px)}80%{transform:translateX(.4px)}}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}}.pxi-mute .x{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMute = forwardRef(function IconMute2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-mute", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-mute ${className}` : "pxi pxi-mute",
        children: [
          /* @__PURE__ */ jsx("g", { className: "m", children: /* @__PURE__ */ jsx("path", { d: "M8.6 4.9A3.75 3.75 0 0 1 15.75 6.25V10.9M8.25 8.4V11.25A3.75 3.75 0 0 0 14.6 14M4.75 11.5A7.25 7.25 0 0 0 17 16.7M19.25 11.5C19.25 12.5 19.05 13.4 18.7 14.25M12 18.75V21.75" }) }),
          /* @__PURE__ */ jsx("path", { className: "x", pathLength: "1", d: "M3 3L21 21" })
        ]
      }
    )
  ] });
});
export {
  IconMute
};
