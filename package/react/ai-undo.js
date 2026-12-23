/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-undo{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-undo *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-undo .a{animation:pxi-ai-undo-a .95s}@keyframes pxi-ai-undo-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(1.8px)}28%{transform:translateX(1.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translateX(-1.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateX(.5px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-undo .s{animation:pxi-ai-undo-s .95s}@keyframes pxi-ai-undo-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(24deg) scale(1.1)}28%{transform:rotate(24deg) scale(1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:rotate(-190deg) scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:rotate(-180deg) scale(1.05)}100%{transform:rotate(-180deg) scale(1)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiUndo = forwardRef(function IconAiUndo2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-undo", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-undo ${className}` : "pxi pxi-ai-undo",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "a", children: [
            /* @__PURE__ */ jsx("path", { d: "M6.35 4.15L3.39 7.11A0.9 0.9 0 0 0 3.39 8.39L6.35 11.35" }),
            /* @__PURE__ */ jsx("path", { d: "M3.5 7.75H15A6.25 6.25 0 0 1 15 20.25H8" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M10.4 10.5Q11.24 13.16 13.9 14Q11.24 14.84 10.4 17.5Q9.56 14.84 6.9 14Q9.56 13.16 10.4 10.5Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiUndo
};
