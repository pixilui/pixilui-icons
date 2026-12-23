/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-flagged{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-flagged *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-flagged .m{animation:pxi-flagged-wag .55s}@keyframes pxi-flagged-wag{20%{transform:rotate(22deg)}45%{transform:rotate(-16deg)}70%{transform:rotate(7deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-flagged .p{animation:pxi-flagged-shake .45s ease-in-out .1s}@keyframes pxi-flagged-shake{20%{transform:translateX(-1.6px) rotate(-3deg)}40%{transform:translateX(1.4px) rotate(2deg)}60%{transform:translateX(-.9px)}80%{transform:translateX(.4px)}}[data-state=flagged] .pxi-flagged .p{animation:pxi-pop .4s cubic-bezier(.34,1.56,.64,1),pxi-flagged-shake .4s ease-in-out .4s}[data-state=flagged] .pxi-flagged .s{animation:pxi-draw .28s cubic-bezier(.23,1,.32,1) .15s both}[data-state=flagged] .pxi-flagged .d{animation:pxi-pop0 .3s cubic-bezier(.34,1.56,.64,1) .35s both}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}@keyframes pxi-pop{from{transform:scale(.6)}}@keyframes pxi-pop0{from{transform:scale(0)}}}.pxi-flagged .m{transform-origin:50% 100%}.pxi-flagged .s{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFlagged = forwardRef(function IconFlagged2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-flagged", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-flagged ${className}` : "pxi pxi-flagged",
        children: /* @__PURE__ */ jsxs("g", { className: "p", children: [
          /* @__PURE__ */ jsx("path", { d: "M12 2.4C12.35 2.4 12.7 2.47 13 2.6L18.4 4.75A2.25 2.25 0 0 1 19.8 6.85V11.5C19.8 16.3 16.9 19.5 13 21.3A2.3 2.3 0 0 1 11 21.3C7.1 19.5 4.2 16.3 4.2 11.5V6.85A2.25 2.25 0 0 1 5.6 4.75L11 2.6C11.3 2.47 11.65 2.4 12 2.4Z" }),
          /* @__PURE__ */ jsxs("g", { className: "m", children: [
            /* @__PURE__ */ jsx("path", { className: "s", pathLength: "1", d: "M12 7.75L12 12.25" }),
            /* @__PURE__ */ jsx("path", { className: "d", d: "M11.7 15.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 15.75L12.01 15.75" })
          ] })
        ] })
      }
    )
  ] });
});
export {
  IconFlagged
};
