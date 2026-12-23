/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-snowflake{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-snowflake *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-snowflake .s{animation:pxi-snowflake-s 1.1s}@keyframes pxi-snowflake-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateY(6px) rotate(60deg) scale(.7);opacity:0}21%,24%{transform:translateY(-7px) rotate(-120deg) scale(.7);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{opacity:1}60%{transform:translateY(1px) rotate(8deg) scale(1.04);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:rotate(-3deg)}92%{transform:none}}}.pxi-snowflake .s{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSnowflake = forwardRef(function IconSnowflake2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-snowflake", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-snowflake ${className}` : "pxi pxi-snowflake",
        children: /* @__PURE__ */ jsxs("g", { className: "s", children: [
          /* @__PURE__ */ jsx("path", { d: "M12 2.5L12 21.5" }),
          /* @__PURE__ */ jsx("path", { d: "M20.23 7.25L3.77 16.75" }),
          /* @__PURE__ */ jsx("path", { d: "M20.23 16.75L3.77 7.25" }),
          /* @__PURE__ */ jsx("path", { d: "M9.4 3.6L11.78 6.16A0.3 0.3 0 0 0 12.22 6.16L14.6 3.6" }),
          /* @__PURE__ */ jsx("path", { d: "M17.97 5.55L16.94 8.89A0.3 0.3 0 0 0 17.16 9.27L20.57 10.05" }),
          /* @__PURE__ */ jsx("path", { d: "M20.57 13.95L17.16 14.73A0.3 0.3 0 0 0 16.94 15.11L17.97 18.45" }),
          /* @__PURE__ */ jsx("path", { d: "M14.6 20.4L12.22 17.84A0.3 0.3 0 0 0 11.78 17.84L9.4 20.4" }),
          /* @__PURE__ */ jsx("path", { d: "M6.03 18.45L7.06 15.11A0.3 0.3 0 0 0 6.84 14.73L3.43 13.95" }),
          /* @__PURE__ */ jsx("path", { d: "M3.43 10.05L6.84 9.27A0.3 0.3 0 0 0 7.06 8.89L6.03 5.55" })
        ] })
      }
    )
  ] });
});
export {
  IconSnowflake
};
