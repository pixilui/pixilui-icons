/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-server-add{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-server-add *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-server-add .t{animation:pxi-server-add-t .95s}@keyframes pxi-server-add-t{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(-6px);opacity:0}17%,24%{transform:translateY(-5px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{opacity:1}44%{transform:translateY(1.6px) scale(1.03,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(-.8px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-server-add .b{animation:pxi-server-add-b .95s}@keyframes pxi-server-add-b{0%,40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(1.2px) scale(1.02,.93);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(-.3px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-server-add .s{animation:pxi-server-add-s .95s}@keyframes pxi-server-add-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(0)}50%{transform:rotate(-180deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:rotate(8deg) scale(1.3)}92%{transform:scale(.98)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconServerAdd = forwardRef(function IconServerAdd2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-server-add", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-server-add ${className}` : "pxi pxi-server-add",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "t", children: [
            /* @__PURE__ */ jsx("path", { d: "M3.25 5.75A2.75 2.75 0 0 1 6 3L18 3A2.75 2.75 0 0 1 20.75 5.75L20.75 7.75A2.75 2.75 0 0 1 18 10.5L6 10.5A2.75 2.75 0 0 1 3.25 7.75Z" }),
            /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M6.7 6.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7 6.75L7.01 6.75" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M11 21H6.25A3 3 0 0 1 3.25 18V16.5A3 3 0 0 1 6.25 13.5H12" }),
            /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M6.7 17.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7 17.25L7.01 17.25" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M17.75 14.25L17.75 20.75M14.5 17.5L21 17.5" })
        ]
      }
    )
  ] });
});
export {
  IconServerAdd
};
