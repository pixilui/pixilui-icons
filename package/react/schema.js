/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-schema{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-schema *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-schema .a{animation:pxi-schema-a .95s}@keyframes pxi-schema-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translate(-.6px,-.6px) rotate(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translate(.6px,.6px) rotate(3deg)}68%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-schema .b{animation:pxi-schema-b .95s}@keyframes pxi-schema-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translate(.6px,.6px) rotate(-7deg)}40%{transform:translate(.6px,.6px) rotate(-7deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:rotate(3deg) scale(1.1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-schema .l{animation:pxi-schema-l .95s}@keyframes pxi-schema-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,28%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}29%{opacity:1}58%{stroke-dashoffset:0;opacity:1}}}.pxi-schema [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSchema = forwardRef(function IconSchema2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-schema", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-schema ${className}` : "pxi pxi-schema",
        children: [
          /* @__PURE__ */ jsx("g", { className: "a", children: /* @__PURE__ */ jsx("path", { d: "M2.5 5A2.25 2.25 0 0 1 4.75 2.75L8.75 2.75A2.25 2.25 0 0 1 11 5L11 9.5A2.25 2.25 0 0 1 8.75 11.75L4.75 11.75A2.25 2.25 0 0 1 2.5 9.5ZM2.5 6.5H11" }) }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M11 9H14.25A3 3 0 0 1 17.25 12V12.25" }),
          /* @__PURE__ */ jsx("g", { className: "b", children: /* @__PURE__ */ jsx("path", { d: "M13 14.5A2.25 2.25 0 0 1 15.25 12.25L19.25 12.25A2.25 2.25 0 0 1 21.5 14.5L21.5 19A2.25 2.25 0 0 1 19.25 21.25L15.25 21.25A2.25 2.25 0 0 1 13 19ZM13 16H21.5" }) })
        ]
      }
    )
  ] });
});
export {
  IconSchema
};
