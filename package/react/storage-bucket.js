/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-storage-bucket{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-storage-bucket *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-storage-bucket .s{animation:pxi-storage-bucket-s 1.15s}@keyframes pxi-storage-bucket-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(-.8px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translateY(7px) rotate(40deg);opacity:0}33%{transform:translateY(-3px);opacity:0}62%{transform:translateY(-3px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{opacity:1}88%{transform:translateY(.4px)}98%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-storage-bucket .o{animation:pxi-storage-bucket-o 1.15s}@keyframes pxi-storage-bucket-o{0%,10%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(-.8px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translateY(7px);opacity:0}43%{transform:translateY(-3px);opacity:0}70%{transform:translateY(-3px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{opacity:1}94%{transform:translateY(.3px)}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-storage-bucket .b{animation:pxi-storage-bucket-b 1.15s}@keyframes pxi-storage-bucket-b{0%,26%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:translateY(.8px) rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translateY(.8px) rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(-2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:none}}}.pxi-storage-bucket .b{transform-box:view-box;transform-origin:12px 21.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconStorageBucket = forwardRef(function IconStorageBucket2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-storage-bucket", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-storage-bucket ${className}` : "pxi pxi-storage-bucket",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M3.25 9.5A8.75 2.75 0 1 1 20.75 9.5A8.75 2.75 0 1 1 3.25 9.5Z" }),
            /* @__PURE__ */ jsx("path", { d: "M3.25 9.5L5 18.9C5.3 20.7 8.4 21.75 12 21.75C15.6 21.75 18.7 20.7 19 18.9L20.75 9.5" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M6.5 2.85A1.1 1.1 0 0 1 7.6 1.75L9.15 1.75A1.1 1.1 0 0 1 10.25 2.85L10.25 4.4A1.1 1.1 0 0 1 9.15 5.5L7.6 5.5A1.1 1.1 0 0 1 6.5 4.4Z" }),
          /* @__PURE__ */ jsx("path", { className: "o", d: "M13.1 3.6a1.9 1.9 0 1 1 3.8 0a1.9 1.9 0 1 1 -3.8 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconStorageBucket
};
