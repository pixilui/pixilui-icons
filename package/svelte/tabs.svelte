<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-tabs{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-tabs *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tabs .t{animation:pxi-tabs-t .8s}@keyframes pxi-tabs-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(1,.15)}32%{transform:scale(1,.15);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(1,1.14)}78%{transform:scale(1,.97)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tabs .l{animation:pxi-tabs-l .8s}@keyframes pxi-tabs-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(-.8px) scale(1.5,1)}34%{transform:translateX(-.8px) scale(1.5,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(.85,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tabs .b{animation:pxi-tabs-b .8s}@keyframes pxi-tabs-b{0%,36%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateY(.8px)}74%{transform:none}}}.pxi-tabs .t{transform-box:view-box;transform-origin:7.25px 9px}.pxi-tabs .l{transform-box:view-box;transform-origin:17px 5.5px}";
  const shapes = "<path class=\"b\" d=\"M2.5 9V17A4 4 0 0 0 6.5 21H17.5A4 4 0 0 0 21.5 17V13A4 4 0 0 0 17.5 9Z\"/><path class=\"t\" d=\"M2.5 9V6.5A3.5 3.5 0 0 1 6 3H9A3 3 0 0 1 12 6V9\"/><path class=\"l\" d=\"M15.5 5.5H18.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="tabs" {css} {shapes} {...props} />
