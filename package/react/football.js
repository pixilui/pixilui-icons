/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-football{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-football *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-football .b{animation:pxi-football-b 1.05s}@keyframes pxi-football-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}10%{transform:translateY(1px) scale(1.1,.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translateY(-2.4px) rotate(100deg) scale(.97,1.03);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:translateY(1px) rotate(190deg) scale(1.1,.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:translateY(-1px) rotate(250deg) scale(1);animation-timing-function:cubic-bezier(.55,0,1,.45)}82%{transform:translateY(.4px) rotate(280deg) scale(1.04,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}94%{transform:translateY(0) rotate(288deg) scale(1)}100%{transform:rotate(288deg)}}}.pxi-football .b{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFootball = forwardRef(function IconFootball2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-football", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-football ${className}` : "pxi pxi-football",
        children: /* @__PURE__ */ jsxs("g", { className: "b", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z" }),
          /* @__PURE__ */ jsx("path", { d: "M11.59 8.3A0.7 0.7 0 0 1 12.41 8.3L15.39 10.46A0.7 0.7 0 0 1 15.65 11.25L14.51 14.75A0.7 0.7 0 0 1 13.84 15.24L10.16 15.24A0.7 0.7 0 0 1 9.49 14.75L8.35 11.25A0.7 0.7 0 0 1 8.61 10.46Z" }),
          /* @__PURE__ */ jsx("path", { d: "M12 8L12 4.6M15.8 10.76L19.04 9.71M14.35 15.24L16.35 17.99M9.65 15.24L7.65 17.99M8.2 10.76L4.96 9.71" })
        ] })
      }
    )
  ] });
});
export {
  IconFootball
};
