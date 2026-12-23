<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-lamp{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-lamp *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-lamp .a{animation:pxi-lamp-a 1.1s}@keyframes pxi-lamp-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:rotate(-9deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:rotate(2deg)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-lamp .h{animation:pxi-lamp-h 1.1s}@keyframes pxi-lamp-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(28deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:rotate(-15deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:rotate(4deg)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-lamp .r{animation:pxi-lamp-r 1.1s}@keyframes pxi-lamp-r{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{transform:scale(.2);opacity:0}48%{transform:scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{opacity:1}70%{transform:scale(1.25)}86%{transform:none}}}.pxi-lamp .h{transform-box:view-box;transform-origin:12px 6.5px}.pxi-lamp .r{transform-box:view-box;transform-origin:14.5px 8px}.pxi-lamp .a{transform-box:view-box;transform-origin:9.5px 17.5px}";
  const shapes = "<path d=\"M5 21H14M9.5 21V17.5\"/><g class=\"a\"><path d=\"M9.5 17.5L6 11L12 6.5\"/><g class=\"h\"><path d=\"M9.75 5.1L14.4 9.6L17.9 6.4C17.5 3.6 15.3 2.1 12.9 2.4Z\"/><path class=\"r\" d=\"M18.25 11L19.5 13M15.4 12.75L15.75 15M20.4 8.4L22 9.25\"/></g></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="lamp" {css} {shapes} {...props} />
