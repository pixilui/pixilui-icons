<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-key-card{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-key-card *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-key-card .c{animation:pxi-key-card-c 1s}@keyframes pxi-key-card-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(-1.6px) rotate(-3deg) scale(1.02);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateY(2px) rotate(2deg)}48%{transform:translateY(2px) rotate(2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:translateY(-.4px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-key-card .k{animation:pxi-key-card-k 1s}@keyframes pxi-key-card-k{0%,40%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(-90deg) scale(1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}}.pxi-key-card .k{transform-box:view-box;transform-origin:9.1px 13.4px}";
  const shapes = "<g class=\"c\"><path d=\"M4.5 6A3.75 3.75 0 0 1 8.25 2.25L15.75 2.25A3.75 3.75 0 0 1 19.5 6L19.5 18A3.75 3.75 0 0 1 15.75 21.75L8.25 21.75A3.75 3.75 0 0 1 4.5 18Z\"/><path d=\"M10 5.75H14\"/><g class=\"k\"><path d=\"M7 13.4a2.1 2.1 0 1 1 4.2 0a2.1 2.1 0 1 1 -4.2 0Z\"/><path d=\"M11.2 13.4H16.25V15.5M13.9 13.4V15\"/></g></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="key-card" {css} {shapes} {...props} />
