/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-bridge{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bridge *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bridge .d{animation:pxi-bridge-d 1.1s}@keyframes pxi-bridge-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(2.4px) scale(1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:translateY(-1.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translateY(1.1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:translateY(-.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bridge .c{animation:pxi-bridge-c 1.1s}@keyframes pxi-bridge-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1,1.25);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:scale(1,.78);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:scale(1,1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:scale(1,.97);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-bridge .c{transform-box:view-box;transform-origin:12px 5.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBridge = forwardRef(function IconBridge2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-bridge", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-bridge ${className}` : "pxi pxi-bridge",
        children: [
          /* @__PURE__ */ jsx("g", { className: "d", children: /* @__PURE__ */ jsx("path", { d: "M2.25 16.75H21.75M12 10.5V16.75" }) }),
          /* @__PURE__ */ jsx("path", { d: "M7 4V20.5M17 4V20.5" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M2.25 12C4.5 11 6 9 7 5.5C9 11.5 15 11.5 17 5.5C18 9 19.5 11 21.75 12" })
        ]
      }
    )
  ] });
});
export {
  IconBridge
};
