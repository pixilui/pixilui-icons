/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-sdk{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-sdk *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sdk .t{animation:pxi-sdk-t 1.05s}@keyframes pxi-sdk-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(.6px)}22%{transform:translateY(.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:translateY(-1.6px) rotate(-13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateY(-1.4px) rotate(-11deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}76%{transform:translateY(.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sdk .b{animation:pxi-sdk-b 1.05s}@keyframes pxi-sdk-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(.6px) scale(1.02,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:none}70%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}79%{transform:translateY(.7px) scale(1.02,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sdk .l{animation:pxi-sdk-l 1.05s}@keyframes pxi-sdk-l{0%,22%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:translate(-1.4px,-.7px)}62%{transform:translate(-1.4px,-.7px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sdk .r{animation:pxi-sdk-r 1.05s}@keyframes pxi-sdk-r{0%,22%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:translate(1.4px,-.7px)}62%{transform:translate(1.4px,-.7px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sdk .s{animation:pxi-sdk-s 1.05s}@keyframes pxi-sdk-s{0%,22%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:rotate(24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}}.pxi-sdk .t{transform-box:view-box;transform-origin:2.5px 12px}.pxi-sdk .b{transform-box:view-box;transform-origin:12px 20.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSdk = forwardRef(function IconSdk2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-sdk", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-sdk ${className}` : "pxi pxi-sdk",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2.5 12V17.25A3.5 3.5 0 0 0 6 20.75H18A3.5 3.5 0 0 0 21.5 17.25V12Z" }),
          /* @__PURE__ */ jsxs("g", { className: "t", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.5 12V10.5A3.5 3.5 0 0 1 6 7H18A3.5 3.5 0 0 1 21.5 10.5V12" }),
            /* @__PURE__ */ jsx("path", { d: "M8.25 7V5.75A2.5 2.5 0 0 1 10.75 3.25H13.25A2.5 2.5 0 0 1 15.75 5.75V7" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M10.3 14.5L8.68 16.12A0.4 0.4 0 0 0 8.68 16.68L10.3 18.3" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M13.7 14.5L15.32 16.12A0.4 0.4 0 0 1 15.32 16.68L13.7 18.3" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12.6 14.6L11.4 18.2" })
        ]
      }
    )
  ] });
});
export {
  IconSdk
};
