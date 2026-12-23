<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-column-add{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-column-add *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-column-add .t{animation:pxi-column-add-t .9s}@keyframes pxi-column-add-t{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:scale(.72,1)}28%{transform:scale(.72,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(1.06,1)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-column-add .c{animation:pxi-column-add-c .9s}@keyframes pxi-column-add-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateX(-2.7px)}28%{transform:translateX(-2.7px);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateX(.9px)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-column-add .s{animation:pxi-column-add-s .9s}@keyframes pxi-column-add-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(0)}40%{transform:translateX(-5px) rotate(-180deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateX(.8px) rotate(8deg) scale(1.28)}88%{transform:none}}}.pxi-column-add .t{transform-box:view-box;transform-origin:3px 12px}";
  const shapes = "<g class=\"t\"><path d=\"M12.5 20.5L7 20.5A4 4 0 0 1 3 16.5L3 7.5A4 4 0 0 1 7 3.5L12.5 3.5\"/><path d=\"M3 12H12.5\"/></g><path class=\"c\" d=\"M12.5 3.5V20.5\"/><path class=\"s\" d=\"M18.5 9L18.5 15M15.5 12L21.5 12\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="column-add" {css} {shapes} {...props} />
