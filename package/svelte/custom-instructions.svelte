<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-custom-instructions{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-custom-instructions *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-custom-instructions .a{animation:pxi-custom-instructions-a 1.05s}@keyframes pxi-custom-instructions-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateX(-6px) scale(1.12)}38%{transform:translateX(-6px) scale(1.12);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:translateX(1px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-custom-instructions .b{animation:pxi-custom-instructions-b 1.05s}@keyframes pxi-custom-instructions-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateX(6px) scale(1.12)}42%{transform:translateX(6px) scale(1.12);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:translateX(-1px)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-custom-instructions .c{animation:pxi-custom-instructions-c 1.05s}@keyframes pxi-custom-instructions-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(1.5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-custom-instructions .c{transform-box:view-box;transform-origin:12px 21.5px}";
  const shapes = "<g class=\"c\"><path d=\"M3.25 6.75A4.25 4.25 0 0 1 7.5 2.5L16.5 2.5A4.25 4.25 0 0 1 20.75 6.75L20.75 17.25A4.25 4.25 0 0 1 16.5 21.5L7.5 21.5A4.25 4.25 0 0 1 3.25 17.25Z\"/><path d=\"M7.25 7H12.5\"/></g><path d=\"M7.25 12H16.75M7.25 16.75H16.75\"/><path class=\"a\" d=\"M12.3 12a1.7 1.7 0 1 1 3.4 0a1.7 1.7 0 1 1 -3.4 0Z\"/><path class=\"b\" d=\"M8.2 16.75a1.7 1.7 0 1 1 3.4 0a1.7 1.7 0 1 1 -3.4 0Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="custom-instructions" {css} {shapes} {...props} />
