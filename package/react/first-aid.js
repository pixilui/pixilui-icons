/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-first-aid{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-first-aid *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-first-aid .f{animation:pxi-first-aid-f .95s}@keyframes pxi-first-aid-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(1.08,.8);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateY(-3px) rotate(-5deg) scale(.95,1.06);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateY(.6px) rotate(0deg) scale(1.06,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(-.6px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-first-aid .s{animation:pxi-first-aid-s .95s}@keyframes pxi-first-aid-s{0%,40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:rotate(90deg) scale(1.5)}76%{transform:rotate(90deg) scale(.96)}92%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}}.pxi-first-aid .f{transform-box:view-box;transform-origin:12px 20.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFirstAid = forwardRef(function IconFirstAid2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-first-aid", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-first-aid ${className}` : "pxi pxi-first-aid",
        children: /* @__PURE__ */ jsxs("g", { className: "f", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.5 11A4.25 4.25 0 0 1 6.75 6.75L17.25 6.75A4.25 4.25 0 0 1 21.5 11L21.5 16.5A4.25 4.25 0 0 1 17.25 20.75L6.75 20.75A4.25 4.25 0 0 1 2.5 16.5Z" }),
          /* @__PURE__ */ jsx("path", { d: "M8 6.75V5.75A2.5 2.5 0 0 1 10.5 3.25H13.5A2.5 2.5 0 0 1 16 5.75V6.75" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 10.75L12 16.75M9 13.75L15 13.75" })
        ] })
      }
    )
  ] });
});
export {
  IconFirstAid
};
