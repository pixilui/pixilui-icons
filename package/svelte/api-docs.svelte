<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-api-docs{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-api-docs *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-api-docs .b{animation:pxi-api-docs-b .95s}@keyframes pxi-api-docs-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(.8px) scale(1.05,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translateY(-2.6px) rotate(-7deg) scale(.98,1.03);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:translateY(.5px) rotate(1deg) scale(1.04,.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-api-docs .l{animation:pxi-api-docs-l .95s}@keyframes pxi-api-docs-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateX(-1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:translateX(.3px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-api-docs .r{animation:pxi-api-docs-r .95s}@keyframes pxi-api-docs-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(-1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateX(1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:translateX(-.3px)}90%{transform:none}}}.pxi-api-docs .b{transform-box:view-box;transform-origin:12px 21.75px}";
  const shapes = "<g class=\"b\"><path d=\"M20 17.25H6.9A2.4 2.4 0 0 0 6.9 21.75H20V5.25A3 3 0 0 0 17 2.25H7.5A3 3 0 0 0 4.5 5.25V19.5\"/><path class=\"l\" d=\"M10.5 7.15L8.67 9.44A0.5 0.5 0 0 0 8.67 10.06L10.5 12.35\"/><path class=\"r\" d=\"M13.9 7.15L15.73 9.44A0.5 0.5 0 0 1 15.73 10.06L13.9 12.35\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="api-docs" {css} {shapes} {...props} />
