<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-red-team{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-red-team *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-red-team .x{animation:pxi-red-team-x 1.1s}@keyframes pxi-red-team-x{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translate(2px,-1.6px) scale(1.06);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:translate(-1.8px,1.4px) scale(1.06);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(45deg) scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:rotate(92deg) scale(1.03)}88%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-red-team .s{animation:pxi-red-team-s 1.1s}@keyframes pxi-red-team-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translate(1.6px,1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:translate(-1.6px,-1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:scale(.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:scale(1.18)}92%{transform:none}}}.pxi-red-team .x{transform-box:view-box;transform-origin:12px 12px}.pxi-red-team .s{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<g class=\"x\"><path d=\"M4.5 12a7.5 7.5 0 1 1 15 0a7.5 7.5 0 1 1 -15 0Z\"/><path d=\"M12 1.75V6.75M12 17.25V22.25M1.75 12H6.75M17.25 12H22.25\"/></g><path class=\"s\" d=\"M12 9.1Q12.58 11.42 14.9 12Q12.58 12.58 12 14.9Q11.42 12.58 9.1 12Q11.42 11.42 12 9.1Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="red-team" {css} {shapes} {...props} />
