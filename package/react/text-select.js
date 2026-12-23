/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-text-select{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-text-select *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-select .c{animation:pxi-text-select-c .9s}@keyframes pxi-text-select-c{0%{opacity:1;animation-timing-function:steps(1)}10%{opacity:0;animation-timing-function:steps(1)}24%{opacity:1;animation-timing-function:steps(1)}36%{opacity:0;animation-timing-function:steps(1)}50%{opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-select .a{animation:pxi-text-select-a .9s}@keyframes pxi-text-select-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(3px) scale(.7,1)}46%{transform:translateX(3px) scale(.7,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateX(-.8px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-select .b{animation:pxi-text-select-b .9s}@keyframes pxi-text-select-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-3px) scale(.7,1)}46%{transform:translateX(-3px) scale(.7,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateX(.8px)}88%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTextSelect = forwardRef(function IconTextSelect2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-text-select", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-text-select ${className}` : "pxi pxi-text-select",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M12 5.5V18.5M9 3.25C10.8 3.25 12 4 12 5.5C12 4 13.2 3.25 15 3.25M9 20.75C10.8 20.75 12 20 12 18.5C12 20 13.2 20.75 15 20.75" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M8 7.25H6.25A3.5 3.5 0 0 0 2.75 10.75V13.25A3.5 3.5 0 0 0 6.25 16.75H8" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M16 7.25H17.75A3.5 3.5 0 0 1 21.25 10.75V13.25A3.5 3.5 0 0 1 17.75 16.75H16" })
        ]
      }
    )
  ] });
});
export {
  IconTextSelect
};
