<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-superintelligence{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-superintelligence *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-superintelligence .s{animation:pxi-superintelligence-s 1.2s}@keyframes pxi-superintelligence-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(-20deg) scale(.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:rotate(98deg) scale(1.12);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(90deg) scale(.98)}94%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-superintelligence .o{animation:pxi-superintelligence-o 1.2s}@keyframes pxi-superintelligence-o{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(374deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:rotate(357deg)}95%{transform:rotate(360deg)}100%{transform:rotate(360deg)}}}.pxi-superintelligence .s{transform-box:view-box;transform-origin:12px 12px}.pxi-superintelligence .o{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<path class=\"s\" d=\"M12 5.6Q13.28 10.72 18.4 12Q13.28 13.28 12 18.4Q10.72 13.28 5.6 12Q10.72 10.72 12 5.6Z\"/><path class=\"o\" d=\"M17.7 5.3C19.9 4.4 21.4 4.5 21.8 5.5C22.7 7.6 18.9 12.2 13.2 15.9M6.3 18.7C4.1 19.6 2.6 19.5 2.2 18.5C1.6 17 3.2 14.3 6 11.6\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="superintelligence" {css} {shapes} {...props} />
