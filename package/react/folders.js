/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-folders{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-folders *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folders .a{animation:pxi-folders-a .8s}@keyframes pxi-folders-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translate(1px,-1.8px) rotate(5deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translate(-.8px,.8px) rotate(0deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:translate(.2px,-.2px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folders .b{animation:pxi-folders-b .8s}@keyframes pxi-folders-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translate(-1px,1px) rotate(-4deg)}36%{transform:translate(-1px,1px) rotate(-4deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:translate(.7px,-.7px) rotate(0deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translate(-.2px,.2px)}}}.pxi-folders .a{transform-box:view-box;transform-origin:6px 16.5px}.pxi-folders .b{transform-box:view-box;transform-origin:6px 20.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFolders = forwardRef(function IconFolders2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-folders", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-folders ${className}` : "pxi pxi-folders",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M6 6.85A2.6 2.6 0 0 1 8.6 4.25L10.64 4.25A1.2 1.2 0 0 1 11.56 4.68L13 6.39A1 1 0 0 0 13.77 6.75L18.75 6.75A3 3 0 0 1 21.75 9.75L21.75 13A3.5 3.5 0 0 1 18.25 16.5L9.5 16.5A3.5 3.5 0 0 1 6 13Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2.25 7.5V15.75A4.5 4.5 0 0 0 6.75 20.25H17" })
        ]
      }
    )
  ] });
});
export {
  IconFolders
};
