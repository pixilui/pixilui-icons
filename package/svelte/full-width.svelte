<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-full-width{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-full-width *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-full-width .b{animation:pxi-full-width-b 1s}@keyframes pxi-full-width-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(.7,1)}28%{transform:scale(.7,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(1.26,1)}62%{transform:scale(1.26,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-full-width .l{animation:pxi-full-width-l 1s}@keyframes pxi-full-width-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateX(2.4px)}28%{transform:translateX(2.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateX(-1.4px)}62%{transform:translateX(-1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-full-width .r{animation:pxi-full-width-r 1s}@keyframes pxi-full-width-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateX(-2.4px)}28%{transform:translateX(-2.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateX(1.4px)}62%{transform:translateX(1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}";
  const shapes = "<path class=\"b\" d=\"M7.25 8.5A3 3 0 0 1 10.25 5.5L13.75 5.5A3 3 0 0 1 16.75 8.5L16.75 15.5A3 3 0 0 1 13.75 18.5L10.25 18.5A3 3 0 0 1 7.25 15.5Z\"/><path class=\"l\" d=\"M4.2 9.7L2.18 11.72A0.4 0.4 0 0 0 2.18 12.28L4.2 14.3\"/><path class=\"r\" d=\"M19.8 9.7L21.82 11.72A0.4 0.4 0 0 1 21.82 12.28L19.8 14.3\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="full-width" {css} {shapes} {...props} />
