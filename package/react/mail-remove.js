/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-mail-remove{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-mail-remove *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mail-remove .s{animation:pxi-mail-remove-s .95s}@keyframes pxi-mail-remove-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(2px) scale(1.2,1);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateX(-6px)}44%{transform:translateX(-5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translateX(1px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mail-remove .m{animation:pxi-mail-remove-m .95s}@keyframes pxi-mail-remove-m{0%,20%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:translateX(-3px) rotate(-12deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateX(1px) rotate(4deg)}76%{transform:rotate(-1deg)}90%{transform:none}}}.pxi-mail-remove .m{transform-box:view-box;transform-origin:6px 19.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMailRemove = forwardRef(function IconMailRemove2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-mail-remove", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-mail-remove ${className}` : "pxi pxi-mail-remove",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "m", children: [
            /* @__PURE__ */ jsx("path", { d: "M11 19.75L6.75 19.75A4.5 4.5 0 0 1 2.25 15.25L2.25 8.75A4.5 4.5 0 0 1 6.75 4.25L17.25 4.25A4.5 4.5 0 0 1 21.75 8.75L21.75 11.25" }),
            /* @__PURE__ */ jsx("path", { className: "f", d: "M3.1 6.6L10.58 12.07A2.4 2.4 0 0 0 13.42 12.07L20.9 6.6" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M15.25 18.5L21.25 18.5" })
        ]
      }
    )
  ] });
});
export {
  IconMailRemove
};
