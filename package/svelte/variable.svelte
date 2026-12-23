<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-variable{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-variable *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-variable .x{animation:pxi-variable-x .8s}@keyframes pxi-variable-x{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:translateY(8px) rotate(40deg) scale(.7);opacity:0}25%{transform:translateY(-9px) rotate(-90deg) scale(.7);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{opacity:1}54%{transform:translateY(.8px) rotate(0deg) scale(1.1,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translateY(-.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-variable .a{animation:pxi-variable-a .8s}@keyframes pxi-variable-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(1px)}46%{transform:translateX(1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateX(-1.2px)}80%{transform:translateX(.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-variable .b{animation:pxi-variable-b .8s}@keyframes pxi-variable-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(-1px)}46%{transform:translateX(-1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateX(1.2px)}80%{transform:translateX(-.2px)}}}";
  const shapes = "<path class=\"a\" d=\"M7 3.5C4.6 5.7 3.25 8.6 3.25 12C3.25 15.4 4.6 18.3 7 20.5\"/><path class=\"b\" d=\"M17 3.5C19.4 5.7 20.75 8.6 20.75 12C20.75 15.4 19.4 18.3 17 20.5\"/><path class=\"x\" d=\"M8.75 8.75L15.25 15.25M15.25 8.75L8.75 15.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="variable" {css} {shapes} {...props} />
