/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-price-up{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-price-up *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-price-up .a{animation:pxi-price-up-a .9s}@keyframes pxi-price-up-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(1.8px) scale(1.05,.8);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateY(-10px);opacity:0}35%{transform:translateY(5px) scale(.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}66%{transform:translateY(-1.8px) scale(1.08)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-price-up .c{animation:pxi-price-up-c .9s}@keyframes pxi-price-up-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(.6px) scale(1.05,.92);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(-1.8px) scale(.98,1.04);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateY(.6px) scale(1.02,.97)}74%{transform:none}}}.pxi-price-up .c{transform-box:view-box;transform-origin:12px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPriceUp = forwardRef(function IconPriceUp2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-price-up", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-price-up ${className}` : "pxi pxi-price-up",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M12.5 21.2A9.25 9.25 0 1 1 21.2 12.5" }),
            /* @__PURE__ */ jsx("path", { d: "M14.6 9.4C14.2 8.5 13.2 7.9 12 7.9C10.5 7.9 9.4 8.7 9.4 9.85C9.4 12.4 14.5 11.3 14.5 14M12 7.9V6.25M9.3 14.4C9.7 15.4 10.7 16 12 16.1" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M18.5 21.45L18.5 15.2M15.75 17.7L17.86 15.59A0.9 0.9 0 0 1 19.14 15.59L21.25 17.7" })
        ]
      }
    )
  ] });
});
export {
  IconPriceUp
};
