/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-folder-locked{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-folder-locked *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-locked .s{animation:pxi-folder-locked-s .85s}@keyframes pxi-folder-locked-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(-1.5px)}52%{transform:translateY(-1.5px);animation-timing-function:cubic-bezier(.55,0,1,.45)}64%{transform:translateY(.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-locked .f{animation:pxi-folder-locked-f .85s}@keyframes pxi-folder-locked-f{0%,12%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(-.8px) scale(1.01,1.03)}36%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateY(-.8px) scale(1.01,1.03)}60%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:scale(1.02,.96)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-locked .k{animation:pxi-folder-locked-k .85s}@keyframes pxi-folder-locked-k{0%,56%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(.6px) scale(1.08,.94)}88%{transform:none}}}.pxi-folder-locked .f{transform-box:view-box;transform-origin:12px 20.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFolderLocked = forwardRef(function IconFolderLocked2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-folder-locked", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-folder-locked ${className}` : "pxi pxi-folder-locked",
        children: [
          /* @__PURE__ */ jsx("g", { className: "f", children: /* @__PURE__ */ jsx("path", { d: "M2.5 7.35A3.35 3.35 0 0 1 5.85 4L8.54 4A1.4 1.4 0 0 1 9.62 4.5L11.34 6.57A1.2 1.2 0 0 0 12.26 7L17.5 7A4 4 0 0 1 21.5 11L21.5 16A4.25 4.25 0 0 1 17.25 20.25L6.75 20.25A4.25 4.25 0 0 1 2.5 16Z" }) }),
          /* @__PURE__ */ jsxs("g", { className: "k", children: [
            /* @__PURE__ */ jsx("path", { d: "M8.4 14.7A1.7 1.7 0 0 1 10.1 13L13.9 13A1.7 1.7 0 0 1 15.6 14.7L15.6 16.2A1.7 1.7 0 0 1 13.9 17.9L10.1 17.9A1.7 1.7 0 0 1 8.4 16.2Z" }),
            /* @__PURE__ */ jsx("path", { className: "s", d: "M10 13V11.9A2 2 0 0 1 14 11.9V13" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconFolderLocked
};
