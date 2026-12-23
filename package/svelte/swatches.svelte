<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-swatches{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-swatches *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-swatches .b{animation:pxi-swatches-b 1s}@keyframes pxi-swatches-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:rotate(-24deg)}34%{transform:rotate(-24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(-2deg)}93%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-swatches .c{animation:pxi-swatches-c 1s}@keyframes pxi-swatches-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:rotate(-50deg);opacity:1}34%{transform:rotate(-50deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:rotate(9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:rotate(-2deg)}96%{transform:none}}}.pxi-swatches .b{transform-box:view-box;transform-origin:6.75px 17.25px}.pxi-swatches .c{transform-box:view-box;transform-origin:6.75px 17.25px}";
  const shapes = "<path d=\"M10.5 17.25A3.75 3.75 0 0 1 3 17.25V5A2.25 2.25 0 0 1 5.25 2.75H8.25A2.25 2.25 0 0 1 10.5 5Z\"/><path d=\"M6.45 17.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6.75 17.25L6.76 17.25\"/><path class=\"b\" d=\"M10.5 8.2L13.1 5.6A2.25 2.25 0 0 1 16.25 5.6L18.4 7.7A2.25 2.25 0 0 1 18.4 10.9L9.6 19.7\"/><path class=\"c\" d=\"M15.9 13.5H19A2.25 2.25 0 0 1 21.25 15.75V18.75A2.25 2.25 0 0 1 19 21H6.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="swatches" {css} {shapes} {...props} />
