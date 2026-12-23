/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-glasses{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-glasses *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-glasses .g{animation:pxi-ai-glasses-g 1.05s}@keyframes pxi-ai-glasses-g{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateY(3px) rotate(-7deg)}34%{transform:translateY(3px) rotate(-7deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateY(-2px) rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:translateY(.4px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-glasses .s{animation:pxi-ai-glasses-s 1.05s}@keyframes pxi-ai-glasses-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translate(-2.4px,1.8px) rotate(-50deg) scale(.8)}34%{transform:translate(-2.4px,1.8px) rotate(-50deg) scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translate(.3px,-.8px) rotate(100deg) scale(1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}}.pxi-ai-glasses .s{transform-box:view-box;transform-origin:12px 6px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiGlasses = forwardRef(function IconAiGlasses2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-glasses", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-glasses ${className}` : "pxi pxi-ai-glasses",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "g", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.5 16a3.75 3.75 0 1 1 7.5 0a3.75 3.75 0 1 1 -7.5 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M14 16a3.75 3.75 0 1 1 7.5 0a3.75 3.75 0 1 1 -7.5 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M10 15.2A2.6 2.6 0 0 1 14 15.2M2.6 15L4 9.6A1.9 1.9 0 0 1 5.8 8.25M21.4 15L20 9.6A1.9 1.9 0 0 0 18.2 8.25" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 2.4Q12.72 5.28 15.6 6Q12.72 6.72 12 9.6Q11.28 6.72 8.4 6Q11.28 5.28 12 2.4Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiGlasses
};
