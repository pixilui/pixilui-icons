<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-wallet{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-wallet *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-wallet .f{animation:pxi-wallet-f .85s}@keyframes pxi-wallet-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:scale(1,1.55)}40%{transform:scale(1,1.55);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:scale(1,.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:scale(1,1.04)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-wallet .c{animation:pxi-wallet-c .85s}@keyframes pxi-wallet-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(.5,1)}48%{transform:scale(.5,1);animation-timing-function:cubic-bezier(.55,0,1,.45)}62%{transform:scale(1.22,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:scale(.97,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-wallet .b{animation:pxi-wallet-b .85s}@keyframes pxi-wallet-b{0%,52%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(.6px) scale(1.02,.97)}84%{transform:none}}}.pxi-wallet .f{transform-box:view-box;transform-origin:12px 7.5px}.pxi-wallet .c{transform-box:view-box;transform-origin:21.5px 14px}.pxi-wallet .b{transform-box:view-box;transform-origin:12px 20.5px}";
  const shapes = "<path class=\"b\" d=\"M2.5 7.5V16.5A4 4 0 0 0 6.5 20.5H17.5A4 4 0 0 0 21.5 16.5V11.5A4 4 0 0 0 17.5 7.5H5.75\"/><path class=\"f\" d=\"M18.5 7.5V6.25A2.5 2.5 0 0 0 16 3.75H6.25A3.75 3.75 0 0 0 2.5 7.5\"/><path class=\"c\" d=\"M21.5 11.75H17.25A2.25 2.25 0 0 0 17.25 16.25H21.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="wallet" {css} {shapes} {...props} />
