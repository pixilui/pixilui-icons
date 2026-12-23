<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-fold{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-fold *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fold .a{animation:pxi-fold-a .75s}@keyframes pxi-fold-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateY(-1.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translateY(2.4px) scale(1.08,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(-.6px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fold .b{animation:pxi-fold-b .75s}@keyframes pxi-fold-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateY(1.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translateY(-2.4px) scale(1.08,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(.6px)}86%{transform:none}}}.pxi-fold .a{transform-box:view-box;transform-origin:12px 8.75px}.pxi-fold .b{transform-box:view-box;transform-origin:12px 15.25px}";
  const shapes = "<path class=\"a\" d=\"M6.75 3.5L11.15 7.9A1.2 1.2 0 0 0 12.85 7.9L17.25 3.5\"/><path class=\"b\" d=\"M6.75 20.5L11.15 16.1A1.2 1.2 0 0 1 12.85 16.1L17.25 20.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="fold" {css} {shapes} {...props} />
