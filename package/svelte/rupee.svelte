<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-rupee{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-rupee *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rupee .c{animation:pxi-rupee-c .95s}@keyframes pxi-rupee-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(1px) scale(1.05,.92);animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:translateY(-1.6px) scale(.05,1.02);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateY(-1.6px) scale(-1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateY(-.6px) scale(.05,1);animation-timing-function:cubic-bezier(.55,0,1,.45)}80%{transform:translateY(.6px) scale(1.06,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}94%{transform:none}}}.pxi-rupee .c{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<g class=\"c\"><path d=\"M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z\"/><path d=\"M8.75 7.5H15.25M8.75 10.4H15.25M8.75 7.5H10.75A2.9 2.9 0 0 1 10.75 13.3H8.75L13.25 17\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="rupee" {css} {shapes} {...props} />
