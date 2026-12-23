/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ungroup{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ungroup *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ungroup .a{animation:pxi-ungroup-a .9s}@keyframes pxi-ungroup-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:translate(3.6px,3.6px) rotate(-12deg) scale(.9)}30%{transform:translate(3.6px,3.6px) rotate(-12deg) scale(.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translate(-1.6px,-1.6px) rotate(8deg)}74%{transform:rotate(-1deg)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ungroup .b{animation:pxi-ungroup-b .9s}@keyframes pxi-ungroup-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:translate(-3.6px,-3.6px) rotate(-12deg) scale(.9)}30%{transform:translate(-3.6px,-3.6px) rotate(-12deg) scale(.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translate(1.6px,1.6px) rotate(8deg)}74%{transform:rotate(-1deg)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ungroup .c{animation:pxi-ungroup-c .9s}@keyframes pxi-ungroup-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:scale(.3);opacity:0}19%,40%{transform:translate(-3px,3px) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}64%{transform:translate(1px,-1px) scale(1.1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ungroup .d{animation:pxi-ungroup-d .9s}@keyframes pxi-ungroup-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:scale(.3);opacity:0}19%,40%{transform:translate(3px,-3px) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}64%{transform:translate(-1px,1px) scale(1.1)}86%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconUngroup = forwardRef(function IconUngroup2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ungroup", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ungroup ${className}` : "pxi pxi-ungroup",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2.75 5.55A2.8 2.8 0 0 1 5.55 2.75L8.95 2.75A2.8 2.8 0 0 1 11.75 5.55L11.75 8.95A2.8 2.8 0 0 1 8.95 11.75L5.55 11.75A2.8 2.8 0 0 1 2.75 8.95Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12.25 15.05A2.8 2.8 0 0 1 15.05 12.25L18.45 12.25A2.8 2.8 0 0 1 21.25 15.05L21.25 18.45A2.8 2.8 0 0 1 18.45 21.25L15.05 21.25A2.8 2.8 0 0 1 12.25 18.45Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M16.5 4.25H17.25A2.5 2.5 0 0 1 19.75 6.75V7.5" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M7.5 19.75H6.75A2.5 2.5 0 0 1 4.25 17.25V16.5" })
        ]
      }
    )
  ] });
});
export {
  IconUngroup
};
