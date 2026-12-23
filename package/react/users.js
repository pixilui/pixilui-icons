/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-users{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-users *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-users .a{animation:pxi-users-a .85s}@keyframes pxi-users-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateX(-1px) rotate(-4deg)}46%{transform:translateX(-1px) rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:translateX(.3px) rotate(1deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-users .c{animation:pxi-users-c .85s}@keyframes pxi-users-c{0%,6%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(-3.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translate(1.4px,-.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateX(-.3px)}90%{transform:none}}}.pxi-users .a{transform-box:view-box;transform-origin:9px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconUsers = forwardRef(function IconUsers2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-users", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-users ${className}` : "pxi pxi-users",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "a", children: [
            /* @__PURE__ */ jsx("path", { className: "u", d: "M2 20C2 16.4 4.9 14 9 14C13.1 14 16 16.4 16 20" }),
            /* @__PURE__ */ jsx("path", { className: "h", d: "M5 7a4 4 0 1 1 8 0a4 4 0 1 1 -8 0Z" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M15.5 3.4A4 4 0 0 1 15.5 10.6" }),
            /* @__PURE__ */ jsx("path", { d: "M18 14.6C20.4 15.4 22 17.4 22 20" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconUsers
};
