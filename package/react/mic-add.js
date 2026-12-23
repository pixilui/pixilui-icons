/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-mic-add{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-mic-add *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mic-add .m{animation:pxi-mic-add-m .9s}@keyframes pxi-mic-add-m{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(1px) scale(1.05,.9);animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:translateY(-1.6px) rotate(-7deg) scale(.97,1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateY(.4px) rotate(3deg)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mic-add .s{animation:pxi-mic-add-s .9s}@keyframes pxi-mic-add-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(0)}32%{transform:rotate(-180deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:rotate(8deg) scale(1.35)}80%{transform:scale(.97)}}}.pxi-mic-add .m{transform-box:view-box;transform-origin:10.5px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMicAdd = forwardRef(function IconMicAdd2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-mic-add", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-mic-add ${className}` : "pxi pxi-mic-add",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "m", children: [
            /* @__PURE__ */ jsx("path", { d: "M7 6A3.5 3.5 0 0 1 10.5 2.5L10.5 2.5A3.5 3.5 0 0 1 14 6L14 10.5A3.5 3.5 0 0 1 10.5 14L10.5 14A3.5 3.5 0 0 1 7 10.5Z" }),
            /* @__PURE__ */ jsx("path", { d: "M3.5 10.75A7 7 0 0 0 10.5 17.75V21.5" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M18.25 14.6L18.25 20.4M15.35 17.5L21.15 17.5" })
        ]
      }
    )
  ] });
});
export {
  IconMicAdd
};
