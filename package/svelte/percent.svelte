<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-percent{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-percent *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-percent .g{animation:pxi-percent-g .85s}@keyframes pxi-percent-g{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(-22deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(196deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:rotate(177deg)}100%{transform:rotate(180deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-percent .a{animation:pxi-percent-a .85s}@keyframes pxi-percent-a{0%,24%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translate(-1px,-1px) scale(1.15);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:scale(.95)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-percent .b{animation:pxi-percent-b .85s}@keyframes pxi-percent-b{0%,24%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translate(1px,1px) scale(1.15);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:scale(.95)}90%{transform:none}}}.pxi-percent .g{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<g class=\"g\"><path d=\"M18.75 5.25L5.25 18.75\"/><path class=\"a\" d=\"M4.25 7a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z\"/><path class=\"b\" d=\"M14.25 17a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="percent" {css} {shapes} {...props} />
