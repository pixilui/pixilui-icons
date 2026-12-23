<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-focus-mode{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-focus-mode *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-focus-mode .f{animation:pxi-focus-mode-f .85s}@keyframes pxi-focus-mode-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-12deg) scale(1.08)}30%{transform:rotate(-12deg) scale(1.08);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(96deg) scale(.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:rotate(89deg) scale(1.01)}100%{transform:rotate(90deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-focus-mode .d{animation:pxi-focus-mode-d .85s}@keyframes pxi-focus-mode-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:scale(.6)}48%{transform:scale(.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1.18)}86%{transform:none}}}.pxi-focus-mode .f{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<g class=\"f\"><path d=\"M8 3H7.5A4.5 4.5 0 0 0 3 7.5V8\"/><path d=\"M16 3H16.5A4.5 4.5 0 0 1 21 7.5V8\"/><path d=\"M16 21L16.5 21A4.5 4.5 0 0 0 21 16.5L21 16\"/><path d=\"M8 21L7.5 21A4.5 4.5 0 0 1 3 16.5L3 16\"/></g><path class=\"d\" d=\"M9 12a3 3 0 1 1 6 0a3 3 0 1 1 -6 0Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="focus-mode" {css} {shapes} {...props} />
