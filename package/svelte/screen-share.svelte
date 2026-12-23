<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-screen-share{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-screen-share *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-screen-share .a{animation:pxi-screen-share-a .8s}@keyframes pxi-screen-share-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(1px) scale(1.04,.88);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:translateY(-8px);opacity:0}39%{transform:translateY(4px) scale(1,.6);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{opacity:1}70%{transform:translateY(-.8px) scale(1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-screen-share .s{animation:pxi-screen-share-s .8s}@keyframes pxi-screen-share-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(.4px)}26%{transform:translateY(.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:translateY(-1px)}62%{transform:translateY(.2px)}80%{transform:none}}}.pxi-screen-share .a{transform-box:view-box;transform-origin:12px 13.5px}";
  const shapes = "<g class=\"s\"><path d=\"M2.25 7.25A4.25 4.25 0 0 1 6.5 3L17.5 3A4.25 4.25 0 0 1 21.75 7.25L21.75 12.75A4.25 4.25 0 0 1 17.5 17L6.5 17A4.25 4.25 0 0 1 2.25 12.75Z\"/></g><path class=\"b\" d=\"M12 17V21M8.25 21H15.75\"/><path class=\"a\" d=\"M12 13.5V7.1M9.25 9.5L11.36 7.39A0.9 0.9 0 0 1 12.64 7.39L14.75 9.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="screen-share" {css} {shapes} {...props} />
