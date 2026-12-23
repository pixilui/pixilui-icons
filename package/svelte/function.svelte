<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-function{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-function *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-function .f{animation:pxi-function-f .8s}@keyframes pxi-function-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:rotate(-11deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:rotate(8deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:rotate(-2deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-function .x{animation:pxi-function-x .8s}@keyframes pxi-function-x{0%,38%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translate(1.4px,-2.6px) rotate(60deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}74%{transform:translateY(.5px) rotate(92deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:translateY(-.2px) rotate(90deg)}100%{transform:rotate(90deg)}}}.pxi-function .f{transform-box:view-box;transform-origin:6.5px 20.4px}.pxi-function .x{transform-box:view-box;transform-origin:17.5px 15.75px}";
  const shapes = "<g class=\"f\"><path d=\"M13.5 3.75C10.9 3 9.4 4.2 9 6.75L7 17.25C6.6 19.8 5.1 21 2.75 20.25M5.5 9.5H12.25\"/></g><path class=\"x\" d=\"M14.5 12L20.5 19.5M20.5 12L14.5 19.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="function" {css} {shapes} {...props} />
