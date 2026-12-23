<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-hide{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-hide *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hide .e{animation:pxi-hide-e 1.05s}@keyframes pxi-hide-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(1,-.85)}42%{transform:scale(1,-.85);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:scale(1.03,1.16);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:scale(1,.95)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hide .l{animation:pxi-hide-l 1.05s}@keyframes pxi-hide-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(.8)}42%{transform:scale(.8);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:scale(1,1.2);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:none}}}.pxi-hide .e{transform-box:view-box;transform-origin:12px 11.5px}.pxi-hide .l{transform-box:view-box;transform-origin:12px 13.5px}";
  const shapes = "<g class=\"e\"><path d=\"M2.5 9C4.9 13 8.2 14.75 12 14.75C15.8 14.75 19.1 13 21.5 9\"/><path class=\"l\" d=\"M12 15L12 18.75M6.75 13.6L5 16.75M17.25 13.6L19 16.75\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="hide" {css} {shapes} {...props} />
