/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-mic-stand{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-mic-stand *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mic-stand .m{animation:pxi-mic-stand-m 1.1s}@keyframes pxi-mic-stand-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(15deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:rotate(-14deg)}60%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:rotate(3deg)}95%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mic-stand .p{animation:pxi-mic-stand-p 1.1s}@keyframes pxi-mic-stand-p{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:rotate(-4deg)}60%{transform:rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:rotate(1deg)}95%{transform:none}}}.pxi-mic-stand .m{transform-box:view-box;transform-origin:12px 10.5px}.pxi-mic-stand .p{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMicStand = forwardRef(function IconMicStand2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-mic-stand", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-mic-stand ${className}` : "pxi pxi-mic-stand",
        children: [
          /* @__PURE__ */ jsx("path", { className: "p", d: "M8 21.5H16M12 21.5V10.5" }),
          /* @__PURE__ */ jsxs("g", { className: "m", children: [
            /* @__PURE__ */ jsx("path", { d: "M4.5 13.6L15.4 8.9" }),
            /* @__PURE__ */ jsx("path", { d: "M14.95 7.72A2.4 2.4 0 0 1 16.22 4.58L18.25 3.72A2.4 2.4 0 0 1 21.39 4.99L21.39 4.99A2.4 2.4 0 0 1 20.12 8.13L18.1 8.99A2.4 2.4 0 0 1 14.95 7.72Z" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconMicStand
};
