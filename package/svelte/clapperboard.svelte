<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-clapperboard{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-clapperboard *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-clapperboard .a{animation:pxi-clapperboard-a .9s}@keyframes pxi-clapperboard-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:rotate(-21deg)}36%{transform:rotate(-21deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:rotate(1.5deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-clapperboard .b{animation:pxi-clapperboard-b .9s}@keyframes pxi-clapperboard-b{0%,44%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateY(1px) scale(1.02,.93);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:translateY(-.2px)}86%{transform:none}}}.pxi-clapperboard .a{transform-box:view-box;transform-origin:3.4px 9px}.pxi-clapperboard .b{transform-box:view-box;transform-origin:12px 21px}";
  const shapes = "<path class=\"b\" d=\"M2.75 12.75A3 3 0 0 1 5.75 9.75L18.25 9.75A3 3 0 0 1 21.25 12.75L21.25 18A3 3 0 0 1 18.25 21L5.75 21A3 3 0 0 1 2.75 18Z\"/><g class=\"a\"><path d=\"M2.75 5.8A1.2 1.2 0 0 1 3.95 4.6L20.05 4.6A1.2 1.2 0 0 1 21.25 5.8L21.25 7.8A1.2 1.2 0 0 1 20.05 9L3.95 9A1.2 1.2 0 0 1 2.75 7.8Z\"/><path d=\"M9.4 4.6L7.4 9M15.6 4.6L13.6 9\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="clapperboard" {css} {shapes} {...props} />
