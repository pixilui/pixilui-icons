/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-file-heart{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-file-heart *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-heart .h{animation:pxi-file-heart-h .95s}@keyframes pxi-file-heart-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}10%{transform:scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(1.4)}36%{transform:scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(1.3)}70%{transform:scale(.96)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-heart .p{animation:pxi-file-heart-p .95s}@keyframes pxi-file-heart-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}10%{transform:translateY(.7px) scale(1.03,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(-1.6px)}36%{transform:translateY(.7px) scale(1.03,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(-1.2px)}70%{transform:none}}}.pxi-file-heart .p{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFileHeart = forwardRef(function IconFileHeart2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-file-heart", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-file-heart ${className}` : "pxi pxi-file-heart",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "p", children: [
            /* @__PURE__ */ jsx("path", { d: "M4.25 6.75A4.25 4.25 0 0 1 8.5 2.5L12.75 2.5A1.2 1.2 0 0 1 13.6 2.85L19.4 8.65A1.2 1.2 0 0 1 19.75 9.5L19.75 17.25A4.25 4.25 0 0 1 15.5 21.5L8.5 21.5A4.25 4.25 0 0 1 4.25 17.25Z" }),
            /* @__PURE__ */ jsx("path", { className: "f", d: "M13.25 2.75L13.25 7A2 2 0 0 0 15.25 9L19.5 9" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M12 18.1C11.42 18.1 8.4 16.08 8.4 14.06C8.4 12.84 9.26 12.05 10.2 12.05C10.99 12.05 11.64 12.48 12 13.2C12.36 12.48 13.01 12.05 13.8 12.05C14.74 12.05 15.6 12.84 15.6 14.06C15.6 16.08 12.58 18.1 12 18.1Z" })
        ]
      }
    )
  ] });
});
export {
  IconFileHeart
};
