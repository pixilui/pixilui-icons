<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-captions{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-captions *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-captions .a{animation:pxi-captions-a .85s}@keyframes pxi-captions-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}12%{transform:scale(.85,.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:scale(1.12,1.25);animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:scale(.9,.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(1.05,1.15)}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-captions .b{animation:pxi-captions-b .85s}@keyframes pxi-captions-b{0%,30%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:scale(.85,.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(1.12,1.25);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:scale(.9,.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:scale(1.05,1.12)}94%{transform:none}}}";
  const shapes = "<path d=\"M2.25 9A4.75 4.75 0 0 1 7 4.25L17 4.25A4.75 4.75 0 0 1 21.75 9L21.75 15A4.75 4.75 0 0 1 17 19.75L7 19.75A4.75 4.75 0 0 1 2.25 15Z\"/><path class=\"a\" d=\"M10.6 10.4A2.35 2.35 0 0 0 6.5 12A2.35 2.35 0 0 0 10.6 13.6\"/><path class=\"b\" d=\"M17.35 10.4A2.35 2.35 0 0 0 13.25 12A2.35 2.35 0 0 0 17.35 13.6\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="captions" {css} {shapes} {...props} />
