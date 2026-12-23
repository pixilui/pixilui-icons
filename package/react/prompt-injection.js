/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-prompt-injection{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-prompt-injection *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-prompt-injection .n{animation:pxi-prompt-injection-n 1.05s}@keyframes pxi-prompt-injection-n{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(-1.8px)}28%{transform:translateY(-1.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translateY(1px)}66%{transform:translateY(1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:translateY(0)}100%{transform:translateY(0)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-prompt-injection .q{animation:pxi-prompt-injection-q 1.05s}@keyframes pxi-prompt-injection-q{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(-.6px)}42%{transform:translateY(-.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateY(1.6px)}70%{transform:translateY(1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-prompt-injection .p{animation:pxi-prompt-injection-p 1.05s}@keyframes pxi-prompt-injection-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(-1.2px)}42%{transform:translateY(-1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateY(1.6px)}70%{transform:translateY(1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-prompt-injection .b{animation:pxi-prompt-injection-b 1.05s}@keyframes pxi-prompt-injection-b{0%,38%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateY(.6px)}54%{transform:none;animation-timing-function:ease-in-out}62%{transform:translateX(-1px);animation-timing-function:ease-in-out}70%{transform:translateX(.9px);animation-timing-function:ease-in-out}78%{transform:translateX(-.4px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-prompt-injection .t{animation:pxi-prompt-injection-t 1.05s}@keyframes pxi-prompt-injection-t{0%,46%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1.6,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-prompt-injection .t{transform-box:view-box;transform-origin:6px 18.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPromptInjection = forwardRef(function IconPromptInjection2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-prompt-injection", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-prompt-injection ${className}` : "pxi pxi-prompt-injection",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M9.25 14.75H5.5A3.25 3.25 0 0 0 2.25 18V18.5A3.25 3.25 0 0 0 5.5 21.75H18.5A3.25 3.25 0 0 0 21.75 18.5V18A3.25 3.25 0 0 0 18.5 14.75H14.75" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M6 18.25H8.5" }),
          /* @__PURE__ */ jsxs("g", { className: "n", children: [
            /* @__PURE__ */ jsx("path", { d: "M12 11.75V17.75" }),
            /* @__PURE__ */ jsx("path", { d: "M8.6 6.4A1.5 1.5 0 0 1 10.1 4.9L13.9 4.9A1.5 1.5 0 0 1 15.4 6.4L15.4 10.25A1.5 1.5 0 0 1 13.9 11.75L10.1 11.75A1.5 1.5 0 0 1 8.6 10.25Z" }),
            /* @__PURE__ */ jsx("path", { className: "q", d: "M12 4.9V1.75M9.75 1.75H14.25" }),
            /* @__PURE__ */ jsx("path", { className: "p", d: "M8.6 8.4H15.4" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconPromptInjection
};
