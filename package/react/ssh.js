/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ssh{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ssh *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ssh .k{animation:pxi-ssh-k 1.1s}@keyframes pxi-ssh-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(3px) rotate(-6deg)}24%{transform:translateX(3px) rotate(-6deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateX(-3px) rotate(0deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateX(-2.4px) scale(1,-1)}66%{transform:translateX(-2.4px) scale(1,-1);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ssh .f{animation:pxi-ssh-f 1.1s}@keyframes pxi-ssh-f{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translateX(-1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ssh .c{animation:pxi-ssh-c 1.1s}@keyframes pxi-ssh-c{0%,48%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateX(2.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}}.pxi-ssh .k{transform-box:view-box;transform-origin:14.75px 17px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSsh = forwardRef(function IconSsh2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ssh", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ssh ${className}` : "pxi pxi-ssh",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M12.25 19H6.75A4.25 4.25 0 0 1 2.5 14.75V7.25A4.25 4.25 0 0 1 6.75 3H17.25A4.25 4.25 0 0 1 21.5 7.25V10.5" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M6.8 7.15L9.12 9.47A0.4 0.4 0 0 1 9.12 10.03L6.8 12.35" }),
          /* @__PURE__ */ jsxs("g", { className: "k", children: [
            /* @__PURE__ */ jsx("path", { d: "M12.35 17a2.4 2.4 0 1 1 4.8 0a2.4 2.4 0 1 1 -4.8 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M17.15 17H22.5V19.25M19.75 17V18.75" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconSsh
};
