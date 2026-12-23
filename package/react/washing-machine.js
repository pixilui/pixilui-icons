/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-washing-machine{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-washing-machine *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-washing-machine .s{animation:pxi-washing-machine-s 1.2s}@keyframes pxi-washing-machine-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:rotate(120deg);animation-timing-function:linear}58%{transform:rotate(780deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}100%{transform:rotate(1080deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-washing-machine .w{animation:pxi-washing-machine-w 1.2s}@keyframes pxi-washing-machine-w{0%,8%{transform:none;animation-timing-function:ease-in-out}14%{transform:translateX(-1.2px) rotate(-3deg);animation-timing-function:ease-in-out}22%{transform:translate(1.2px,-.8px) rotate(3deg);animation-timing-function:ease-in-out}30%{transform:translateX(-1.2px) rotate(-3deg);animation-timing-function:ease-in-out}38%{transform:translate(1.2px,-.8px) rotate(3deg);animation-timing-function:ease-in-out}46%{transform:translateX(-1.2px) rotate(-3deg);animation-timing-function:ease-in-out}54%{transform:translate(1px,-.6px) rotate(2.5deg);animation-timing-function:ease-in-out}64%{transform:translateX(-.6px) rotate(-1.5deg);animation-timing-function:ease-in-out}76%{transform:none}}}.pxi-washing-machine .s{transform-box:view-box;transform-origin:12px 13.6px}.pxi-washing-machine .w{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconWashingMachine = forwardRef(function IconWashingMachine2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-washing-machine", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-washing-machine ${className}` : "pxi pxi-washing-machine",
        children: /* @__PURE__ */ jsxs("g", { className: "w", children: [
          /* @__PURE__ */ jsx("path", { d: "M3.5 6.5A4 4 0 0 1 7.5 2.5L16.5 2.5A4 4 0 0 1 20.5 6.5L20.5 17.5A4 4 0 0 1 16.5 21.5L7.5 21.5A4 4 0 0 1 3.5 17.5Z" }),
          /* @__PURE__ */ jsx("path", { d: "M7 6H9" }),
          /* @__PURE__ */ jsx("path", { d: "M16.45 6a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM16.75 6L16.76 6" }),
          /* @__PURE__ */ jsx("path", { d: "M7.4 13.6a4.6 4.6 0 1 1 9.2 0a4.6 4.6 0 1 1 -9.2 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M8 14.5C9.4 13.1 10.6 13.3 12 14.3C13.4 15.3 14.8 15.3 16.1 13.9" })
        ] })
      }
    )
  ] });
});
export {
  IconWashingMachine
};
