/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-api-key{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-api-key *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-api-key .k{animation:pxi-api-key-k 1.05s}@keyframes pxi-api-key-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(1px)}24%{transform:translateY(1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateY(-1.4px) scale(-1,1)}58%{transform:translateY(-1.4px) scale(-1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:scale(1,1)}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-api-key .l{animation:pxi-api-key-l 1.05s}@keyframes pxi-api-key-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(1.4px)}26%{transform:translateX(1.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateX(-1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-api-key .r{animation:pxi-api-key-r 1.05s}@keyframes pxi-api-key-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-1.4px)}26%{transform:translateX(-1.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateX(1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}}.pxi-api-key .k{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconApiKey = forwardRef(function IconApiKey2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-api-key", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-api-key ${className}` : "pxi pxi-api-key",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M6 6.5L2.13 11.51A0.8 0.8 0 0 0 2.13 12.49L6 17.5" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M18 6.5L21.87 11.51A0.8 0.8 0 0 1 21.87 12.49L18 17.5" }),
          /* @__PURE__ */ jsxs("g", { className: "k", children: [
            /* @__PURE__ */ jsx("path", { d: "M9.25 7a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M12 9.75V19.5H14.5M12 16H14" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconApiKey
};
