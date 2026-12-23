<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-token-limit{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-token-limit *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-token-limit .n{animation:pxi-token-limit-n 1s}@keyframes pxi-token-limit-n{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-130deg)}28%{transform:rotate(-130deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:rotate(14deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:rotate(-16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:rotate(-3deg)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-token-limit .g{animation:pxi-token-limit-g 1s}@keyframes pxi-token-limit-g{0%,48%{transform:none;animation-timing-function:ease-in-out}54%{transform:translateX(1px) rotate(3deg);animation-timing-function:ease-in-out}62%{transform:translateX(-.7px) rotate(-2deg);animation-timing-function:ease-in-out}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-token-limit .b{animation:pxi-token-limit-b 1s}@keyframes pxi-token-limit-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(.1,1)}28%{transform:scale(.1,1);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:scale(1.4,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:scale(1)}}}.pxi-token-limit .n{transform-box:view-box;transform-origin:12px 13.25px}.pxi-token-limit .g{transform-box:view-box;transform-origin:12px 13px}";
  const shapes = "<path class=\"g\" d=\"M4.6 18.75A9.25 9.25 0 1 1 19.4 18.75\"/><path class=\"n\" d=\"M12 13.25L16.8 8.45\"/><path d=\"M10.9 13.25a1.1 1.1 0 1 1 2.2 0a1.1 1.1 0 1 1 -2.2 0Z\"/><path class=\"b\" d=\"M8 21H16\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="token-limit" {css} {shapes} {...props} />
