<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-inbox{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-inbox *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is([data-state=new],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-inbox .g{animation:pxi-inbox-land .65s}@keyframes pxi-inbox-land{0%{transform:translateY(-2.5px);animation-timing-function:cubic-bezier(.55,0,1,.45)}25%{transform:translateY(1.2px) scale(1.08,.88)}55%{transform:translateY(-.8px) scale(.97,1.04);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:none}}:is([data-state=new],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-inbox .t{animation:pxi-inbox-t .65s}@keyframes pxi-inbox-t{25%{transform:translateY(2.4px) scaleY(1.9)}55%{transform:translateY(-.6px) scaleY(.85)}80%{transform:none}}}.pxi-inbox .g{transform-origin:50% 100%}";
  const shapes = "<g class=\"g\"><path d=\"M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z\"/><path class=\"t\" d=\"M3 13.25H6.9A1.5 1.5 0 0 1 8.3 14.2A4 4 0 0 0 15.7 14.2A1.5 1.5 0 0 1 17.1 13.25H21\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="inbox" {css} {shapes} {...props} />
