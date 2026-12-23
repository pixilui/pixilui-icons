/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-pnpm{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-pnpm *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-pnpm .a{animation:pxi-brand-pnpm-a 1s}@keyframes pxi-brand-pnpm-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(-1.6px)}40%{transform:translateY(-1.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:translateY(.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-pnpm .b{animation:pxi-brand-pnpm-b 1s}@keyframes pxi-brand-pnpm-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(-.8px)}32%{transform:translateY(-.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translateY(.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-pnpm .c{animation:pxi-brand-pnpm-c 1s}@keyframes pxi-brand-pnpm-c{0%,40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(.4px)}74%{transform:none}}}.pxi-brand-pnpm path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-pnpm path{fill:#F69220}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandPnpm = forwardRef(function IconBrandPnpm2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-pnpm", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-pnpm ${className}` : "pxi pxi-brand-pnpm",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2 2V8.25H8.25V2ZM3.67 3.67H6.58V6.58H3.67ZM8.88 2V8.25H15.12V2ZM10.54 3.67H13.46V6.58H10.54ZM15.75 2V8.25H22V2ZM17.42 3.67H20.33V6.58H17.42Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M8.88 8.88V15.12H15.12V8.88ZM15.75 8.88V15.12H22V8.88ZM17.42 10.54H20.33V13.46H17.42Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M2 15.75V22H8.25V15.75ZM8.88 15.75V22H15.12V15.75ZM15.75 15.75V22H22V15.75Z" })
        ]
      }
    )
  ] });
});
export {
  IconBrandPnpm
};
