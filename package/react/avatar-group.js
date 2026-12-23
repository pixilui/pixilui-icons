/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-avatar-group{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-avatar-group *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-avatar-group .a{animation:pxi-avatar-group-a 1.05s}@keyframes pxi-avatar-group-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(.8px) scale(.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:translateX(-.8px) rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-avatar-group .b{animation:pxi-avatar-group-b 1.05s}@keyframes pxi-avatar-group-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translateX(-3.4px)}26%{transform:translateX(-3.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateX(.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-avatar-group .c{animation:pxi-avatar-group-c 1.05s}@keyframes pxi-avatar-group-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translateX(-7px)}30%{transform:translateX(-7px);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateX(1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAvatarGroup = forwardRef(function IconAvatarGroup2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-avatar-group", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-avatar-group ${className}` : "pxi pxi-avatar-group",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "a", children: [
            /* @__PURE__ */ jsx("path", { d: "M2 12a5.75 5.75 0 1 1 11.5 0a5.75 5.75 0 1 1 -11.5 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M6.1 10.4a1.65 1.65 0 1 1 3.3 0a1.65 1.65 0 1 1 -3.3 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M4.9 16.6C5.4 15.1 6.4 14.4 7.75 14.4C9.1 14.4 10.1 15.1 10.6 16.6" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M14.53 6.53A5.75 5.75 0 0 1 14.53 17.47" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M18.84 6.75A5.75 5.75 0 0 1 18.84 17.25" })
        ]
      }
    )
  ] });
});
export {
  IconAvatarGroup
};
