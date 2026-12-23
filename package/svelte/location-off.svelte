<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-location-off{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-location-off *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-location-off .p{animation:pxi-location-off-p 1.05s}@keyframes pxi-location-off-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:rotate(10deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:rotate(-34deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:rotate(22deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-location-off .k{animation:pxi-location-off-k 1.05s}@keyframes pxi-location-off-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:rotate(-90deg) scale(.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:rotate(8deg) scale(1.3)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-location-off .g{animation:pxi-location-off-g 1.05s}@keyframes pxi-location-off-g{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:scale(.82);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(1.06)}72%{transform:none}}}.pxi-location-off .p{transform-box:view-box;transform-origin:12px 19px}.pxi-location-off .k{transform-box:view-box;transform-origin:12px 9px}.pxi-location-off .g{transform-box:view-box;transform-origin:12px 19.5px}";
  const shapes = "<g class=\"p\"><path d=\"M12 19C11.5 19 11.05 18.8 10.7 18.4C7.6 15 5.25 12.3 5.25 8.9A6.75 6.75 0 0 1 18.75 8.9C18.75 12.3 16.4 15 13.3 18.4C12.95 18.8 12.5 19 12 19Z\"/><path class=\"k\" d=\"M10.2 7.2L13.8 10.8M13.8 7.2L10.2 10.8\"/></g><path class=\"g\" d=\"M6.9 17.35C4.7 17.75 3.25 18.45 3.25 19.25C3.25 20.6 7.2 21.75 12 21.75C16.8 21.75 20.75 20.6 20.75 19.25C20.75 18.45 19.3 17.75 17.1 17.35\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="location-off" {css} {shapes} {...props} />
