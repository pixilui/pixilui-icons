/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-location{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-location *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-location .p{animation:pxi-ai-location-p .85s}@keyframes pxi-ai-location-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(-5px);opacity:0}17%,20%{transform:translateY(-6px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{opacity:1}46%{transform:translateY(.8px) scale(1.1,.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(-1.4px) scale(.97,1.05);animation-timing-function:cubic-bezier(.55,0,1,.45)}76%{transform:translateY(.2px) scale(1.02,.97)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-location .s{animation:pxi-ai-location-s .85s}@keyframes pxi-ai-location-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(.4)}44%{transform:rotate(-90deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:rotate(6deg) scale(1.25)}88%{transform:scale(.98)}}}.pxi-ai-location .p{transform-box:view-box;transform-origin:12px 21.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiLocation = forwardRef(function IconAiLocation2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-location", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-location ${className}` : "pxi pxi-ai-location",
        children: /* @__PURE__ */ jsxs("g", { className: "p", children: [
          /* @__PURE__ */ jsx("path", { d: "M12 21.75C8.2 18.2 4.5 14.4 4.5 9.9A7.5 7.5 0 0 1 19.5 9.9C19.5 14.4 15.8 18.2 12 21.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 6Q12.94 8.96 15.9 9.9Q12.94 10.84 12 13.8Q11.06 10.84 8.1 9.9Q11.06 8.96 12 6Z" })
        ] })
      }
    )
  ] });
});
export {
  IconAiLocation
};
