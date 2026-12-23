<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-next{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-next *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-next .t{animation:pxi-next-t .75s}@keyframes pxi-next-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateX(-1.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateX(2.6px) scale(.94,1.03);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateX(-0.7px)}82%{transform:translateX(0.1px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-next .l{animation:pxi-next-l .75s}@keyframes pxi-next-l{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateX(1.7px) rotate(5deg)}68%{transform:translateX(-0.3px) rotate(-1.5deg)}86%{transform:none}}}.pxi-next .l{transform-box:view-box;transform-origin:19.75px 19px}";
  const shapes = "<path class=\"t\" d=\"M3.5 8.06A2.2 2.2 0 0 1 6.9 6.22L13.19 10.33A2 2 0 0 1 13.19 13.67L6.9 17.78A2.2 2.2 0 0 1 3.5 15.94Z\"/><path class=\"l\" d=\"M19.75 5V19\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="next" {css} {shapes} {...props} />
