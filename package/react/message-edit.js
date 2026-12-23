/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-message-edit{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-message-edit *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-message-edit .e{animation:pxi-message-edit-e .9s}@keyframes pxi-message-edit-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translate(-6.4px,-7.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}27%{transform:translate(-6.4px,-8.2px) rotate(-2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translate(-5px,-7.8px) rotate(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:translate(-3.6px,-8.2px) rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:translate(-1.2px,-7.8px) rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:translate(.3px,.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-message-edit .l{animation:pxi-message-edit-l .9s}@keyframes pxi-message-edit-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,26%{stroke-dashoffset:1;opacity:0;animation-timing-function:linear}27%{opacity:1}54%{stroke-dashoffset:0;opacity:1}}}.pxi-message-edit [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMessageEdit = forwardRef(function IconMessageEdit2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-message-edit", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-message-edit ${className}` : "pxi pxi-message-edit",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M21.25 10.75L21.25 8A5 5 0 0 0 16.25 3L7.75 3A5 5 0 0 0 2.75 8L2.75 19.48A1.3 1.3 0 0 0 4.77 20.56L7.85 18.52A1.6 1.6 0 0 1 8.73 18.25L11.5 18.25" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M7.25 12.25H13" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M19.51 12.28A1.4 1.4 0 0 1 21.49 12.28L22.07 12.86A1.4 1.4 0 0 1 22.07 14.84L17.37 19.53A0.5 0.5 0 0 1 17.15 19.66L14.58 20.39A0.5 0.5 0 0 1 13.96 19.77L14.69 17.2A0.5 0.5 0 0 1 14.82 16.98Z" })
        ]
      }
    )
  ] });
});
export {
  IconMessageEdit
};
