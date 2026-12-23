/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-lora{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-lora *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-lora .s{animation:pxi-lora-s .95s}@keyframes pxi-lora-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(1.6px) rotate(6deg)}30%{transform:translateX(1.6px) rotate(6deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translateX(-1.8px) rotate(0deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateX(.4px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-lora .b{animation:pxi-lora-b .95s}@keyframes pxi-lora-b{0%,40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateX(-1.2px)}70%{transform:translateX(.2px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-lora .k{animation:pxi-lora-k .95s}@keyframes pxi-lora-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(.7)}46%{transform:scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:rotate(96deg) scale(1.2)}88%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconLora = forwardRef(function IconLora2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-lora", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-lora ${className}` : "pxi pxi-lora",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2.25 7A3.75 3.75 0 0 1 6 3.25L10.5 3.25A3.75 3.75 0 0 1 14.25 7L14.25 17A3.75 3.75 0 0 1 10.5 20.75L6 20.75A3.75 3.75 0 0 1 2.25 17Z" }),
          /* @__PURE__ */ jsxs("g", { className: "s", children: [
            /* @__PURE__ */ jsx("path", { d: "M17.75 7.65A1.9 1.9 0 0 1 19.65 5.75L19.85 5.75A1.9 1.9 0 0 1 21.75 7.65L21.75 16.35A1.9 1.9 0 0 1 19.85 18.25L19.65 18.25A1.9 1.9 0 0 1 17.75 16.35Z" }),
            /* @__PURE__ */ jsx("path", { d: "M17.75 9.5H15.9M17.75 14.5H15.9" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "k", d: "M8.25 8.1Q9.19 11.06 12.15 12Q9.19 12.94 8.25 15.9Q7.31 12.94 4.35 12Q7.31 11.06 8.25 8.1Z" })
        ]
      }
    )
  ] });
});
export {
  IconLora
};
