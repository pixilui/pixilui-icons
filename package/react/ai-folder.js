/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-folder{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-folder *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-folder .f{animation:pxi-ai-folder-f .85s}@keyframes pxi-ai-folder-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(1.04,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:scale(.98,1.04)}58%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:scale(1.05,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:scale(.99,1.02)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-folder .s{animation:pxi-ai-folder-s .85s}@keyframes pxi-ai-folder-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(1.2px) scale(1.1,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:translateY(-11px) rotate(90deg) scale(.85);animation-timing-function:cubic-bezier(.55,0,1,.45)}66%{transform:translateY(1px) rotate(180deg) scale(1.12,.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:translateY(-.8px) rotate(180deg)}100%{transform:rotate(180deg)}}}.pxi-ai-folder .f{transform-box:view-box;transform-origin:12px 20.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiFolder = forwardRef(function IconAiFolder2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-folder", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-folder ${className}` : "pxi pxi-ai-folder",
        children: [
          /* @__PURE__ */ jsx("g", { className: "f", children: /* @__PURE__ */ jsx("path", { d: "M2.5 7.35A3.35 3.35 0 0 1 5.85 4L8.54 4A1.4 1.4 0 0 1 9.62 4.5L11.34 6.57A1.2 1.2 0 0 0 12.26 7L17.5 7A4 4 0 0 1 21.5 11L21.5 16A4.25 4.25 0 0 1 17.25 20.25L6.75 20.25A4.25 4.25 0 0 1 2.5 16Z" }) }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 9.9Q12.91 12.79 15.8 13.7Q12.91 14.61 12 17.5Q11.09 14.61 8.2 13.7Q11.09 12.79 12 9.9Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiFolder
};
