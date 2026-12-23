<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-sd-card{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-sd-card *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sd-card .c{animation:pxi-sd-card-c .95s}@keyframes pxi-sd-card-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(2px) scale(1.03,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translateY(-3px) rotate(-7deg)}42%{transform:translateY(-3px) rotate(-7deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:translateY(1.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translateY(-.5px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sd-card .p{animation:pxi-sd-card-p .42s calc(var(--i)*70ms)}@keyframes pxi-sd-card-p{0%,30%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1,1.6)}100%{transform:scale(1)}}}";
  const shapes = "<g class=\"c\"><path d=\"M5 7.66A1.6 1.6 0 0 1 5.47 6.53L9.53 2.47A1.6 1.6 0 0 1 10.66 2L15.5 2A3.5 3.5 0 0 1 19 5.5L19 18.5A3.5 3.5 0 0 1 15.5 22L8.5 22A3.5 3.5 0 0 1 5 18.5Z\"/><path class=\"p\" style=\"--i:0\" d=\"M10.25 5.75L10.25 8.5\"/><path class=\"p\" style=\"--i:1\" d=\"M13 5.75L13 8.5\"/><path class=\"p\" style=\"--i:2\" d=\"M15.75 5.75L15.75 8.5\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="sd-card" {css} {shapes} {...props} />
