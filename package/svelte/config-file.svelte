<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-config-file{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-config-file *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-config-file .a{animation:pxi-config-file-a 1.1s}@keyframes pxi-config-file-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateX(4.6px) scale(1.15)}44%{transform:translateX(4.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-config-file .b{animation:pxi-config-file-b 1.1s}@keyframes pxi-config-file-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translateX(-4.6px) scale(1.15)}52%{transform:translateX(-4.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-config-file .d{animation:pxi-config-file-d 1.1s}@keyframes pxi-config-file-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateY(-.5px) rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-config-file .d{transform-box:view-box;transform-origin:12px 21.5px}";
  const shapes = "<path class=\"d\" d=\"M4.25 6.75A4.25 4.25 0 0 1 8.5 2.5L12.75 2.5A1.2 1.2 0 0 1 13.6 2.85L19.4 8.65A1.2 1.2 0 0 1 19.75 9.5L19.75 17.25A4.25 4.25 0 0 1 15.5 21.5L8.5 21.5A4.25 4.25 0 0 1 4.25 17.25Z\"/><path class=\"x\" d=\"M8 10.5H16\"/><path class=\"y\" d=\"M8 16H16\"/><path class=\"a\" d=\"M9.95 10.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM10.25 10.5L10.26 10.5M9.25 10.5a1 1 0 1 1 2 0a1 1 0 1 1 -2 0Z\"/><path class=\"b\" d=\"M13.45 16a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM13.75 16L13.76 16M12.75 16a1 1 0 1 1 2 0a1 1 0 1 1 -2 0Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="config-file" {css} {shapes} {...props} />
