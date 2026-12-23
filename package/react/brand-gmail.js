/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-gmail{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-gmail *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-gmail .w{animation:pxi-brand-gmail-w .95s}@keyframes pxi-brand-gmail-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(-2.4px) rotate(5deg)}30%{transform:translateY(-2.4px) rotate(5deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translateY(.5px) scale(1.05,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translateY(-.5px) rotate(-1deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}78%{transform:none}100%{transform:none}}}.pxi-brand-gmail .w{transform-box:view-box;transform-origin:12px 20px}.pxi-brand-gmail path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-gmail path{fill:#EA4335}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandGmail = forwardRef(function IconBrandGmail2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-gmail", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-gmail ${className}` : "pxi pxi-brand-gmail",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M22 6.55V18.14C22 18.89 21.39 19.5 20.64 19.5H17.45V11.78L12 15.87L6.55 11.78V19.5H3.36A1.36 1.36 0 0 1 2 18.14V6.55C2 4.86 3.92 3.9 5.27 4.91L6.55 5.87L12 9.96L17.45 5.87L18.73 4.91C20.08 3.9 22 4.86 22 6.55" })
      }
    )
  ] });
});
export {
  IconBrandGmail
};
