<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-copyright{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-copyright *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-copyright .c{animation:pxi-copyright-c .95s}@keyframes pxi-copyright-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:rotate(50deg) scale(.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(-395deg) scale(1.15);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:rotate(-352deg)}100%{transform:rotate(-360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-copyright .o{animation:pxi-copyright-o .95s}@keyframes pxi-copyright-o{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:scale(1.06);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:scale(.99)}92%{transform:none}}}.pxi-copyright .c{transform-box:view-box;transform-origin:12px 12px}.pxi-copyright .o{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<path class=\"o\" d=\"M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z\"/><path class=\"c\" d=\"M14.83 14.83A4 4 0 1 1 14.83 9.17\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="copyright" {css} {shapes} {...props} />
