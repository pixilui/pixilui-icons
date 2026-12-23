/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-castle{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-castle *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-castle .b{animation:pxi-castle-b 1.05s}@keyframes pxi-castle-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:scale(1.04,.5)}26%{transform:scale(1.04,.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:scale(.98,1.08)}64%{transform:scale(1.01,.98)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-castle .f{animation:pxi-castle-f 1.05s}@keyframes pxi-castle-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(.2,1)}34%{transform:scale(.2,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:skewY(10deg) scale(-.9,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:skewY(-10deg) scale(1.15,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:skewY(4deg) scale(.95,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}}}.pxi-castle .b{transform-box:view-box;transform-origin:12px 21px}.pxi-castle .f{transform-box:view-box;transform-origin:12px 4.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCastle = forwardRef(function IconCastle2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-castle", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-castle ${className}` : "pxi pxi-castle",
        children: /* @__PURE__ */ jsxs("g", { className: "b", children: [
          /* @__PURE__ */ jsx("path", { d: "M4 21V9.5H6.75V11.5H9.5V9.5H14.5V11.5H17.25V9.5H20V21ZM9.75 21V17.5A2.25 2.25 0 0 1 14.25 17.5V21M12 9.5V2.75" }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M12 3H16.75L15.4 4.75L16.75 6.5H12" })
        ] })
      }
    )
  ] });
});
export {
  IconCastle
};
