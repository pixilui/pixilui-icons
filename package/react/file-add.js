/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-file-add{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-file-add *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-add .p{animation:pxi-file-add-p .85s}@keyframes pxi-file-add-p{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(4px) scale(.9);opacity:0}19%{transform:translateY(-7px) rotate(-6deg);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{opacity:1}46%{transform:translateY(.8px) rotate(0deg) scale(1.04,.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateY(-.4px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-add .s{animation:pxi-file-add-s .85s}@keyframes pxi-file-add-s{0%,42%{transform:rotate(-90deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:rotate(0deg) scale(1.18)}90%{transform:scale(.98)}}}.pxi-file-add .p{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFileAdd = forwardRef(function IconFileAdd2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-file-add", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-file-add ${className}` : "pxi pxi-file-add",
        children: /* @__PURE__ */ jsxs("g", { className: "p", children: [
          /* @__PURE__ */ jsx("path", { d: "M4.25 6.75A4.25 4.25 0 0 1 8.5 2.5L12.75 2.5A1.2 1.2 0 0 1 13.6 2.85L19.4 8.65A1.2 1.2 0 0 1 19.75 9.5L19.75 17.25A4.25 4.25 0 0 1 15.5 21.5L8.5 21.5A4.25 4.25 0 0 1 4.25 17.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M13.25 2.75L13.25 7A2 2 0 0 0 15.25 9L19.5 9" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 12.1L12 17.9M9.1 15L14.9 15" })
        ] })
      }
    )
  ] });
});
export {
  IconFileAdd
};
