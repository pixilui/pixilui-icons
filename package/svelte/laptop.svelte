<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-laptop{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-laptop *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-laptop .l{animation:pxi-laptop-l .85s}@keyframes pxi-laptop-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:scale(1.05,.04)}34%{transform:scale(1.05,.04);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(.99,1.08)}82%{transform:scale(1,.985)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-laptop .b{animation:pxi-laptop-b .85s}@keyframes pxi-laptop-b{0%,20%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateY(.7px)}42%{transform:none}}}.pxi-laptop .l{transform-box:view-box;transform-origin:12px 19.75px}";
  const shapes = "<path class=\"l\" d=\"M4 7.25A3.25 3.25 0 0 1 7.25 4L16.75 4A3.25 3.25 0 0 1 20 7.25L20 12.75A3.25 3.25 0 0 1 16.75 16L7.25 16A3.25 3.25 0 0 1 4 12.75Z\"/><path class=\"b\" d=\"M1.75 19.75H22.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="laptop" {css} {shapes} {...props} />
