/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-prompt-library{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-prompt-library *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-prompt-library .a{animation:pxi-prompt-library-a .95s}@keyframes pxi-prompt-library-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(-1.6px)}46%{transform:translateY(-1.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:translateY(.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-prompt-library .b{animation:pxi-prompt-library-b .95s}@keyframes pxi-prompt-library-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(-4.5px) rotate(-10deg);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translateY(9px) rotate(0deg) scale(1.2);opacity:0}43%,54%{transform:translateY(4px) scale(1.2,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{opacity:1}78%{transform:translateY(-.6px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-prompt-library .f{animation:pxi-prompt-library-f .95s}@keyframes pxi-prompt-library-f{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translateY(1.4px) scale(1.02,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(-.6px)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-prompt-library .c{animation:pxi-prompt-library-c .95s}@keyframes pxi-prompt-library-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateX(-3px);opacity:0}15%,46%{transform:translateX(-4px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{opacity:1}70%{transform:translateX(1px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-prompt-library .u{animation:pxi-prompt-library-u .95s}@keyframes pxi-prompt-library-u{0%{opacity:1;animation-timing-function:steps(1)}10%{opacity:0;animation-timing-function:steps(1)}60%{opacity:1;animation-timing-function:steps(1)}70%{opacity:0;animation-timing-function:steps(1)}80%{opacity:1}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPromptLibrary = forwardRef(function IconPromptLibrary2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-prompt-library", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-prompt-library ${className}` : "pxi pxi-prompt-library",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M3 13.25A3.75 3.75 0 0 1 6.75 9.5L17.25 9.5A3.75 3.75 0 0 1 21 13.25L21 17.25A3.75 3.75 0 0 1 17.25 21L6.75 21A3.75 3.75 0 0 1 3 17.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M5.5 6.25H18.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M8 3H16" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M7.25 13L9.25 14.8A0.6 0.6 0 0 1 9.25 15.7L7.25 17.5" }),
          /* @__PURE__ */ jsx("path", { className: "u", d: "M12.75 17.5H16.5" })
        ]
      }
    )
  ] });
});
export {
  IconPromptLibrary
};
