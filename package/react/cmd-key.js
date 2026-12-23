/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-cmd-key{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cmd-key *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cmd-key .g{animation:pxi-cmd-key-g .9s}@keyframes pxi-cmd-key-g{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:rotate(-24deg) scale(.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(198deg) scale(1.08);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:rotate(176deg) scale(.99)}94%{transform:rotate(180deg)}100%{transform:rotate(180deg)}}}.pxi-cmd-key .g{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCmdKey = forwardRef(function IconCmdKey2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-cmd-key", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-cmd-key ${className}` : "pxi pxi-cmd-key",
        children: /* @__PURE__ */ jsxs("g", { className: "g", children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M9 9H15V15H9Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M9 9H6.25A3 3 0 1 1 9.25 6V9M15 9V6A3 3 0 1 1 18 9H15M15 15H18A3 3 0 1 1 15 18V15M9 15V18A3 3 0 1 1 6 15H9" })
        ] })
      }
    )
  ] });
});
export {
  IconCmdKey
};
