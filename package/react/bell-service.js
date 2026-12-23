/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-bell-service{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bell-service *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bell-service .b{animation:pxi-bell-service-b 1s}@keyframes pxi-bell-service-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(1.05,.78);animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:scale(.98,1.08);animation-timing-function:ease-in-out}36%{transform:rotate(-6deg);animation-timing-function:ease-in-out}44%{transform:rotate(6deg);animation-timing-function:ease-in-out}52%{transform:rotate(-4deg);animation-timing-function:ease-in-out}60%{transform:rotate(3deg);animation-timing-function:ease-in-out}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bell-service .r{animation:pxi-bell-service-r 1s}@keyframes pxi-bell-service-r{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}8%{transform:scale(.1);opacity:0}18%{transform:scale(.1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{opacity:1}38%{transform:scale(1.35)}50%{transform:scale(.8)}62%{transform:scale(1.2)}80%{transform:none}}}.pxi-bell-service .b{transform-box:view-box;transform-origin:12px 16.5px}.pxi-bell-service .r{transform-box:view-box;transform-origin:12px 13px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBellService = forwardRef(function IconBellService2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-bell-service", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-bell-service ${className}` : "pxi pxi-bell-service",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M3.5 16.5A8.5 8.5 0 0 1 20.5 16.5Z" }),
            /* @__PURE__ */ jsx("path", { d: "M12 8V5.75M10.25 5.5H13.75" })
          ] }),
          /* @__PURE__ */ jsx("path", { d: "M2.75 20H21.25" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M4 6.25L5.4 7.6M20 6.25L18.6 7.6" })
        ]
      }
    )
  ] });
});
export {
  IconBellService
};
