/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-command-palette{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-command-palette *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-command-palette .t{animation:pxi-command-palette-t 1.15s}@keyframes pxi-command-palette-t{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(.05,1);opacity:0}18%{transform:scale(.05,1);opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}21%{opacity:1}42%{transform:scale(1.2,1)}58%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-command-palette .s{animation:pxi-command-palette-s 1.15s}@keyframes pxi-command-palette-s{0%,28%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateY(6.2px)}62%{transform:translateY(6.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translateY(-.4px)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-command-palette .r{animation:pxi-command-palette-r 1.15s}@keyframes pxi-command-palette-r{0%,28%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateY(-6.2px)}62%{transform:translateY(-6.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translateY(.4px)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-command-palette .f{animation:pxi-command-palette-f 1.15s}@keyframes pxi-command-palette-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:none}}}.pxi-command-palette .t{transform-box:view-box;transform-origin:6px 5.88px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCommandPalette = forwardRef(function IconCommandPalette2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-command-palette", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-command-palette ${className}` : "pxi pxi-command-palette",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2.25 5.5A3 3 0 0 1 5.25 2.5L18.75 2.5A3 3 0 0 1 21.75 5.5L21.75 6.25A3 3 0 0 1 18.75 9.25L5.25 9.25A3 3 0 0 1 2.25 6.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M6 5.88H12" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M4.25 14.25A2 2 0 0 1 6.25 12.25L17.75 12.25A2 2 0 0 1 19.75 14.25L19.75 14.75A2 2 0 0 1 17.75 16.75L6.25 16.75A2 2 0 0 1 4.25 14.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M7.25 20.75H13.25" })
        ]
      }
    )
  ] });
});
export {
  IconCommandPalette
};
