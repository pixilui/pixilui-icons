<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-restroom{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-restroom *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-restroom .a{animation:pxi-restroom-a 1.05s}@keyframes pxi-restroom-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(.8px) scale(1.06,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:translateY(-2px) scale(.97,1.03);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translateY(.4px) scale(1.06,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-restroom .b{animation:pxi-restroom-b 1.05s}@keyframes pxi-restroom-b{0%,18%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:translateY(.8px) scale(1.06,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(-2px) scale(.97,1.03);animation-timing-function:cubic-bezier(.55,0,1,.45)}66%{transform:translateY(.4px) scale(1.06,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:none}}}.pxi-restroom .a{transform-box:view-box;transform-origin:6.5px 21.5px}.pxi-restroom .b{transform-box:view-box;transform-origin:17.5px 21.5px}";
  const shapes = "<g class=\"a\"><path d=\"M4.6 4a1.9 1.9 0 1 1 3.8 0a1.9 1.9 0 1 1 -3.8 0Z\"/><path d=\"M3.5 14V10.75A2.4 2.4 0 0 1 5.9 8.35H7.1A2.4 2.4 0 0 1 9.5 10.75V14M5 13.5V21.5M8 13.5V21.5\"/></g><g class=\"b\"><path d=\"M15.6 4a1.9 1.9 0 1 1 3.8 0a1.9 1.9 0 1 1 -3.8 0Z\"/><path d=\"M16.6 8.35H18.4L21 16.25H14ZM16.25 16.25V21.5M18.75 16.25V21.5\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="restroom" {css} {shapes} {...props} />
