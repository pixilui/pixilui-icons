<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-webcam{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-webcam *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-webcam .l{animation:pxi-webcam-l 1.05s}@keyframes pxi-webcam-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translateX(-3.4px) scale(.8,1)}30%{transform:translateX(-3.4px) scale(.8,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateX(3.4px) scale(.8,1)}60%{transform:translateX(3.4px) scale(.8,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-webcam .c{animation:pxi-webcam-c 1.05s}@keyframes pxi-webcam-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-15deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(15deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:rotate(-2deg)}94%{transform:none}}}.pxi-webcam .c{transform-box:view-box;transform-origin:12px 16.75px}";
  const shapes = "<g class=\"c\"><path d=\"M5 9.75a7 7 0 1 1 14 0a7 7 0 1 1 -14 0Z\"/><path class=\"l\" d=\"M9.4 9.75a2.6 2.6 0 1 1 5.2 0a2.6 2.6 0 1 1 -5.2 0Z\"/></g><path d=\"M12 16.75V18.5M7.25 21.25A4.75 2.75 0 0 1 16.75 21.25Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="webcam" {css} {shapes} {...props} />
