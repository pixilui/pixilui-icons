<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-distribute-y{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-distribute-y *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-distribute-y .m{animation:pxi-distribute-y-m .9s}@keyframes pxi-distribute-y-m{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(-4.4px)}28%{transform:translateY(-4.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translateY(4.4px)}54%{transform:translateY(4.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:translateY(-1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:translateY(.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-distribute-y .l{animation:pxi-distribute-y-l .9s}@keyframes pxi-distribute-y-l{0%,16%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateY(-1.8px)}46%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-distribute-y .r{animation:pxi-distribute-y-r .9s}@keyframes pxi-distribute-y-r{0%,42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}51%{transform:translateY(1.8px)}72%{transform:none}}}";
  const shapes = "<path class=\"l\" d=\"M21 3L3 3\"/><path class=\"r\" d=\"M21 21L3 21\"/><path class=\"m\" d=\"M15.9 9A2.1 2.1 0 0 1 18 11.1L18 12.9A2.1 2.1 0 0 1 15.9 15L8.1 15A2.1 2.1 0 0 1 6 12.9L6 11.1A2.1 2.1 0 0 1 8.1 9Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="distribute-y" {css} {shapes} {...props} />
