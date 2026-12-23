<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-noise-reduction{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-noise-reduction *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-noise-reduction .n{animation:pxi-noise-reduction-n 1.05s}@keyframes pxi-noise-reduction-n{0%{animation-timing-function:ease-in-out}8%{transform:scale(1,1.18);animation-timing-function:ease-in-out}16%{transform:scale(1,.85);animation-timing-function:ease-in-out}24%{transform:scale(1,1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:scale(1,.14)}60%{transform:scale(1,.14);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:scale(1,1.08)}95%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-noise-reduction .w{animation:pxi-noise-reduction-w 1.05s}@keyframes pxi-noise-reduction-w{0%,16%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:scale(1,-1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:scale(1,1.4);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:scale(1,-.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-noise-reduction .n{transform-box:view-box;transform-origin:7px 12px}.pxi-noise-reduction .w{transform-box:view-box;transform-origin:17px 12px}";
  const shapes = "<path class=\"n\" d=\"M2 12L3.6 6.5L6 18L8.4 5.5L10.6 16.5L12 12\"/><path class=\"w\" d=\"M12 12C13.2 8.4 15.2 8.4 16.75 12C18.1 15.2 20 15.4 22 12\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="noise-reduction" {css} {shapes} {...props} />
