<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-code-block{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-code-block *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-code-block .s{animation:pxi-code-block-s .8s}@keyframes pxi-code-block-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:rotate(-34deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:rotate(26deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:rotate(-9deg)}82%{transform:rotate(2deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-code-block .a{animation:pxi-code-block-a .8s}@keyframes pxi-code-block-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(1.2px)}36%{transform:translateX(1.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateX(-1.2px)}74%{transform:translateX(.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-code-block .b{animation:pxi-code-block-b .8s}@keyframes pxi-code-block-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(-1.2px)}36%{transform:translateX(-1.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateX(1.2px)}74%{transform:translateX(-.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-code-block .f{animation:pxi-code-block-f .8s}@keyframes pxi-code-block-f{0%,40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1.03)}76%{transform:none}}}";
  const shapes = "<path class=\"f\" d=\"M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z\"/><path class=\"a\" d=\"M9.25 8.25L6.26 11.45A0.8 0.8 0 0 0 6.26 12.55L9.25 15.75\"/><path class=\"b\" d=\"M14.75 8.25L17.74 11.45A0.8 0.8 0 0 1 17.74 12.55L14.75 15.75\"/><path class=\"s\" d=\"M12.9 7.75L11.1 16.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="code-block" {css} {shapes} {...props} />
