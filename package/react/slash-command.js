/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-slash-command{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-slash-command *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-slash-command .s{animation:pxi-slash-command-s 1s}@keyframes pxi-slash-command-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translate(1px,-2.6px) rotate(22deg)}26%{transform:translate(1px,-2.6px) rotate(22deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateY(.6px) rotate(-6deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-slash-command .f{animation:pxi-slash-command-f 1s}@keyframes pxi-slash-command-f{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translateY(1px) scale(1.02,.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translateY(-.3px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-slash-command .t{animation:pxi-slash-command-t 1s}@keyframes pxi-slash-command-t{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(.05,1);opacity:0}42%{transform:scale(.05,1);opacity:0;animation-timing-function:steps(1)}44%{transform:scale(.3,1);opacity:1;animation-timing-function:steps(1)}54%{transform:scale(.6,1);animation-timing-function:steps(1)}64%{transform:scale(.85,1);animation-timing-function:steps(1)}72%{transform:scale(1.1,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:none}}}.pxi-slash-command .t{transform-box:view-box;transform-origin:11.75px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSlashCommand = forwardRef(function IconSlashCommand2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-slash-command", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-slash-command ${className}` : "pxi pxi-slash-command",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2.25 10.5A4.5 4.5 0 0 1 6.75 6L17.25 6A4.5 4.5 0 0 1 21.75 10.5L21.75 13.5A4.5 4.5 0 0 1 17.25 18L6.75 18A4.5 4.5 0 0 1 2.25 13.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M8.75 9.25L6.5 14.75" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M11.75 12H17.25" })
        ]
      }
    )
  ] });
});
export {
  IconSlashCommand
};
