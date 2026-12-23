<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-indent{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-indent *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-indent .c{animation:pxi-indent-c .75s}@keyframes pxi-indent-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(-1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateX(2.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateX(-.3px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-indent .l{animation:pxi-indent-l .75s}@keyframes pxi-indent-l{0%,32%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(.74,1)}62%{transform:scale(.74,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:scale(1.03,1)}}}.pxi-indent .l{transform-box:view-box;transform-origin:21px 12px}";
  const shapes = "<path d=\"M3 4.5H21M3 19.5H21\"/><path class=\"l\" d=\"M11.5 9.5H21M11.5 14.5H21\"/><path class=\"c\" d=\"M3.25 9L6.04 11.39A0.8 0.8 0 0 1 6.04 12.61L3.25 15\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="indent" {css} {shapes} {...props} />
