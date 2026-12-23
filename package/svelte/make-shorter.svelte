<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-make-shorter{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-make-shorter *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-make-shorter .a{animation:pxi-make-shorter-a .95s}@keyframes pxi-make-shorter-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(.4,1)}38%{transform:scale(.4,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(1.05,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-make-shorter .b{animation:pxi-make-shorter-b .95s}@keyframes pxi-make-shorter-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(1.7,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:scale(.45,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:scale(1.08,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-make-shorter .c{animation:pxi-make-shorter-c .95s}@keyframes pxi-make-shorter-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(3.2,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:scale(.4,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:scale(1.1,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-make-shorter .u{animation:pxi-make-shorter-u .95s}@keyframes pxi-make-shorter-u{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateY(-4.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:translateY(.6px)}90%{transform:none}}}.pxi-make-shorter .a{transform-box:view-box;transform-origin:3px 4.5px}.pxi-make-shorter .b{transform-box:view-box;transform-origin:3px 9.5px}.pxi-make-shorter .c{transform-box:view-box;transform-origin:3px 14.5px}";
  const shapes = "<path class=\"a\" d=\"M3 4.5H21\"/><path class=\"b\" d=\"M3 9.5H13.5\"/><path class=\"c\" d=\"M3 14.5H8.5\"/><path class=\"u\" d=\"M17.5 21L17.5 14.5M14.5 17L16.86 14.64A0.9 0.9 0 0 1 18.14 14.64L20.5 17\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="make-shorter" {css} {shapes} {...props} />
