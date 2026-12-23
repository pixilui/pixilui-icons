<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-video-off{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-video-off *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-video-off .s{animation:pxi-video-off-s .8s}@keyframes pxi-video-off-s{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,26%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}27%{opacity:1}46%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-video-off .v{animation:pxi-video-off-v .8s}@keyframes pxi-video-off-v{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translate(1.1px,-1.1px)}74%{transform:translate(-.2px,.2px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-video-off .w{animation:pxi-video-off-w .8s}@keyframes pxi-video-off-w{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translate(-1.1px,1.1px)}74%{transform:translate(.2px,-.2px)}90%{transform:none}}}.pxi-video-off [pathLength]{stroke-dasharray:1}";
  const shapes = "<g class=\"v\"><path d=\"M9 5H11.5A4.25 4.25 0 0 1 15.75 9.25V11.75M15.75 10.4L20.3 7.65A1 1 0 0 1 21.75 8.5V15.6\"/></g><g class=\"w\"><path d=\"M15.75 15.75A4.25 4.25 0 0 1 11.5 19H6.5A4.25 4.25 0 0 1 2.25 14.75V9.25A4.25 4.25 0 0 1 5 5.27\"/></g><path class=\"s\" pathLength=\"1\" d=\"M3 3L21 21\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="video-off" {css} {shapes} {...props} />
