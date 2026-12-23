/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-vault{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-vault *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-vault .w{animation:pxi-vault-w .95s}@keyframes pxi-vault-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-40deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(252deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:rotate(237deg)}100%{transform:rotate(240deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-vault .v{animation:pxi-vault-v .95s}@keyframes pxi-vault-v{0%,64%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:scale(1.03,.97);animation-timing-function:cubic-bezier(.23,1,.32,1)}94%{transform:none}}}.pxi-vault .w{transform-box:view-box;transform-origin:12px 11.25px}.pxi-vault .v{transform-box:view-box;transform-origin:12px 21.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconVault = forwardRef(function IconVault2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-vault", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-vault ${className}` : "pxi pxi-vault",
        children: /* @__PURE__ */ jsxs("g", { className: "v", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.75 7.25A4.5 4.5 0 0 1 7.25 2.75L16.75 2.75A4.5 4.5 0 0 1 21.25 7.25L21.25 15.25A4.5 4.5 0 0 1 16.75 19.75L7.25 19.75A4.5 4.5 0 0 1 2.75 15.25ZM6.5 19.75V21.75M17.5 19.75V21.75" }),
          /* @__PURE__ */ jsx("path", { className: "w", d: "M9.4 11.25a2.6 2.6 0 1 1 5.2 0a2.6 2.6 0 1 1 -5.2 0ZM12 8.65L12 6M14.25 12.55L16.55 13.88M9.75 12.55L7.45 13.88" })
        ] })
      }
    )
  ] });
});
export {
  IconVault
};
