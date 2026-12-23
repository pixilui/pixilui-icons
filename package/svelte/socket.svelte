<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-socket{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-socket *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-socket .e{animation:pxi-socket-e 1s}@keyframes pxi-socket-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}10%{transform:scale(1.3,.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(-.6px) scale(1,1.7)}42%{transform:translateY(-.6px) scale(1,1.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:scale(1.3,.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-socket .m{animation:pxi-socket-m 1s}@keyframes pxi-socket-m{0%,8%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:scale(1.35,1.5)}42%{transform:scale(1.35,1.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-socket .f{animation:pxi-socket-f 1s}@keyframes pxi-socket-f{0%,8%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(1.05)}42%{transform:rotate(0deg) scale(1.05);animation-timing-function:ease-in-out}50%{transform:rotate(-3deg);animation-timing-function:ease-in-out}58%{transform:rotate(3deg);animation-timing-function:ease-in-out}68%{transform:none}}}.pxi-socket .f{transform-box:view-box;transform-origin:12px 12px}.pxi-socket .m{transform-box:view-box;transform-origin:12px 16.5px}";
  const shapes = "<path class=\"f\" d=\"M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z\"/><path class=\"e\" d=\"M9.25 9.25V11.5M14.75 9.25V11.5\"/><path class=\"m\" d=\"M10.25 16.5A1.75 1.75 0 0 1 13.75 16.5V17H10.25Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="socket" {css} {shapes} {...props} />
