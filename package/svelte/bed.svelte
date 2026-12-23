<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-bed{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bed *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bed .h{animation:pxi-bed-h 1.2s}@keyframes pxi-bed-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translateY(.9px) scale(1.08,.92);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateY(-.5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bed .q{animation:pxi-bed-q 1.2s}@keyframes pxi-bed-q{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:scale(1,1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:scale(1,.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bed .z{animation:pxi-bed-z 1.2s}@keyframes pxi-bed-z{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translate(3px,-3px) rotate(14deg) scale(1.3);opacity:0}21%,30%{transform:translate(-4px,4px) rotate(-20deg) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{opacity:1}70%{transform:translate(.8px,-.8px) rotate(6deg) scale(1.3)}92%{transform:none}}}.pxi-bed .q{transform-box:view-box;transform-origin:16px 17px}";
  const shapes = "<path d=\"M2.75 20.5V5M2.75 17H21.25V20.5\"/><path class=\"q\" d=\"M21.25 17V13.75A3.5 3.5 0 0 0 17.75 10.25H11V17\"/><path class=\"h\" d=\"M4.8 11.9a2.1 2.1 0 1 1 4.2 0a2.1 2.1 0 1 1 -4.2 0Z\"/><path class=\"z\" d=\"M14 3.25H16.5L14 6.25H16.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="bed" {css} {shapes} {...props} />
