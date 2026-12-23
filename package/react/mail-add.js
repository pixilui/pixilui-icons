/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-mail-add{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-mail-add *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mail-add .m{animation:pxi-mail-add-m .95s}@keyframes pxi-mail-add-m{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateX(-5px) rotate(-8deg);opacity:0}17%,22%{transform:translate(-7px,-3px) rotate(-16deg);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{opacity:1}50%{transform:translateX(.8px) rotate(3deg)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mail-add .s{animation:pxi-mail-add-s .95s}@keyframes pxi-mail-add-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(0)}48%{transform:rotate(-180deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:rotate(8deg) scale(1.35)}92%{transform:scale(.98)}}}.pxi-mail-add .m{transform-box:view-box;transform-origin:12px 19.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMailAdd = forwardRef(function IconMailAdd2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-mail-add", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-mail-add ${className}` : "pxi pxi-mail-add",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "m", children: [
            /* @__PURE__ */ jsx("path", { d: "M11 19.75L6.75 19.75A4.5 4.5 0 0 1 2.25 15.25L2.25 8.75A4.5 4.5 0 0 1 6.75 4.25L17.25 4.25A4.5 4.5 0 0 1 21.75 8.75L21.75 11.25" }),
            /* @__PURE__ */ jsx("path", { className: "f", d: "M3.1 6.6L10.58 12.07A2.4 2.4 0 0 0 13.42 12.07L20.9 6.6" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M18 14.75L18 21.25M14.75 18L21.25 18" })
        ]
      }
    )
  ] });
});
export {
  IconMailAdd
};
