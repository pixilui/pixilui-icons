<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-eval{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-eval *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-eval .a{animation:pxi-eval-fly .6s}@keyframes pxi-eval-fly{0%{transform:translate(7px,-7px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:none;opacity:1;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translate(.8px,-.8px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-eval .t{animation:pxi-eval-hit .6s}@keyframes pxi-eval-hit{40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(.9)}}}";
  const shapes = "<g class=\"t\"><path d=\"M16.5 12A4.5 4.5 0 1 1 12 7.5\"/><path d=\"M21.05 10.08A9.25 9.25 0 1 1 13.92 2.95\"/></g><g class=\"a\"><path d=\"M12 12L17 7\"/><path d=\"M17.5 7A0.5 0.5 0 0 1 17 6.5L17 4.46A0.5 0.5 0 0 1 17.15 4.1L19.05 2.2A0.5 0.5 0 0 1 19.89 2.49L20.05 3.53A0.5 0.5 0 0 0 20.47 3.95L21.51 4.11A0.5 0.5 0 0 1 21.8 4.95L19.9 6.85A0.5 0.5 0 0 1 19.54 7Z\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="eval" {css} {shapes} {...props} />
