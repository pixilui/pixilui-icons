<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-close-square{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-close-square *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-close-square .a{animation:pxi-close-square-a .9s}@keyframes pxi-close-square-a{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{stroke-dashoffset:-1;opacity:1}10.1%,16%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}17%{opacity:1}30%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-close-square .b{animation:pxi-close-square-b .9s}@keyframes pxi-close-square-b{0%,2%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,38%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}39%{opacity:1}52%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-close-square .r{animation:pxi-close-square-r .9s}@keyframes pxi-close-square-r{0%,24%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:translate(1px,1px) rotate(7deg) scale(.96)}42%{transform:rotate(0deg)}46%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translate(-1px,1px) rotate(-7deg) scale(.96)}76%{transform:rotate(1deg)}90%{transform:none}}}.pxi-close-square [pathLength]{stroke-dasharray:1}";
  const shapes = "<path class=\"r\" d=\"M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z\"/><path class=\"a\" pathLength=\"1\" d=\"M8.75 8.75L15.25 15.25\"/><path class=\"b\" pathLength=\"1\" d=\"M15.25 8.75L8.75 15.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="close-square" {css} {shapes} {...props} />
