/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-antivirus{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-antivirus *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-antivirus .v{animation:pxi-antivirus-v 1.05s}@keyframes pxi-antivirus-v{0%{animation-timing-function:ease-in-out}10%{transform:translateX(-1px) rotate(-22deg);animation-timing-function:ease-in-out}20%{transform:translateX(1px) rotate(22deg);animation-timing-function:ease-in-out}30%{transform:translateX(-1px) rotate(-22deg);animation-timing-function:ease-in-out}40%{transform:scale(1.1);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:scale(.35)}60%{transform:scale(.35);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:rotate(8deg) scale(1.1)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-antivirus .s{animation:pxi-antivirus-s 1.05s}@keyframes pxi-antivirus-s{0%,36%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:scale(.82);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:scale(1.05)}92%{transform:none}}}.pxi-antivirus .v{transform-box:view-box;transform-origin:12px 11.5px}.pxi-antivirus .s{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAntivirus = forwardRef(function IconAntivirus2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-antivirus", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-antivirus ${className}` : "pxi pxi-antivirus",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 2.4C12.35 2.4 12.7 2.47 13 2.6L18.4 4.75A2.25 2.25 0 0 1 19.8 6.85V11.5C19.8 16.3 16.9 19.5 13 21.3A2.3 2.3 0 0 1 11 21.3C7.1 19.5 4.2 16.3 4.2 11.5V6.85A2.25 2.25 0 0 1 5.6 4.75L11 2.6C11.3 2.47 11.65 2.4 12 2.4Z" }),
          /* @__PURE__ */ jsxs("g", { className: "v", children: [
            /* @__PURE__ */ jsx("path", { d: "M9.4 11.5a2.6 2.6 0 1 1 5.2 0a2.6 2.6 0 1 1 -5.2 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M12 8.9L12 7.1" }),
            /* @__PURE__ */ jsx("path", { d: "M14.25 10.2L15.81 9.3" }),
            /* @__PURE__ */ jsx("path", { d: "M14.25 12.8L15.81 13.7" }),
            /* @__PURE__ */ jsx("path", { d: "M12 14.1L12 15.9" }),
            /* @__PURE__ */ jsx("path", { d: "M9.75 12.8L8.19 13.7" }),
            /* @__PURE__ */ jsx("path", { d: "M9.75 10.2L8.19 9.3" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconAntivirus
};
