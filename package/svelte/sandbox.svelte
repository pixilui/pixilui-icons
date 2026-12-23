<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-sandbox{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-sandbox *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sandbox .c{animation:pxi-sandbox-c .9s}@keyframes pxi-sandbox-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateX(-2.4px) rotate(-9deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateX(2.4px) rotate(9deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translate(-.8px,-.6px) rotate(-3deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:translateY(.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sandbox .l{animation:pxi-sandbox-l .9s}@keyframes pxi-sandbox-l{0%,16%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateX(-1px)}46%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sandbox .r{animation:pxi-sandbox-r .9s}@keyframes pxi-sandbox-r{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateX(1px)}68%{transform:none}}}";
  const shapes = "<path class=\"l\" d=\"M8 3H7.5A4.5 4.5 0 0 0 3 7.5V8M8 21L7.5 21A4.5 4.5 0 0 1 3 16.5L3 16\"/><path class=\"r\" d=\"M16 3H16.5A4.5 4.5 0 0 1 21 7.5V8M16 21L16.5 21A4.5 4.5 0 0 0 21 16.5L21 16\"/><path class=\"c\" d=\"M11.55 7.01A0.9 0.9 0 0 1 12.45 7.01L16.3 9.24A0.9 0.9 0 0 1 16.75 10.02L16.75 13.98A0.9 0.9 0 0 1 16.3 14.76L12.45 16.99A0.9 0.9 0 0 1 11.55 16.99L7.7 14.76A0.9 0.9 0 0 1 7.25 13.98L7.25 10.02A0.9 0.9 0 0 1 7.7 9.24ZM7.5 9.65L12 12.25L16.5 9.65M12 12.25V17\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="sandbox" {css} {shapes} {...props} />
