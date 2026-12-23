/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-handcuffs{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-handcuffs *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-handcuffs .a{animation:pxi-handcuffs-a 1s}@keyframes pxi-handcuffs-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translate(-.4px,.8px) rotate(-34deg)}32%{transform:translate(-.4px,.8px) rotate(-34deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translate(.8px,-.8px) rotate(8deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translate(-.3px,.3px) rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-handcuffs .b{animation:pxi-handcuffs-b 1s}@keyframes pxi-handcuffs-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translate(.4px,-.8px) rotate(-34deg)}32%{transform:translate(.4px,-.8px) rotate(-34deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translate(-.8px,.8px) rotate(8deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translate(.3px,-.3px) rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-handcuffs .c{animation:pxi-handcuffs-c 1s}@keyframes pxi-handcuffs-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(1.16)}32%{transform:scale(1.16);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:none}}}.pxi-handcuffs .a{transform-box:view-box;transform-origin:10.8px 12.6px}.pxi-handcuffs .b{transform-box:view-box;transform-origin:13.2px 11.4px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHandcuffs = forwardRef(function IconHandcuffs2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-handcuffs", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-handcuffs ${className}` : "pxi pxi-handcuffs",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "a", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.15 16.25a4.6 4.6 0 1 1 9.2 0a4.6 4.6 0 1 1 -9.2 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M9.6 11.4L11.4 13.2" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M12.65 7.75a4.6 4.6 0 1 1 9.2 0a4.6 4.6 0 1 1 -9.2 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M12.6 10.8L14.4 12.6" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M11 12.4L13 11.6" })
        ]
      }
    )
  ] });
});
export {
  IconHandcuffs
};
