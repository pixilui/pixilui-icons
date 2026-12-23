<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-education{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-education *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-education .c{animation:pxi-education-c .95s}@keyframes pxi-education-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:translateY(-.6px) rotate(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(2.5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(-.6deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-education .t{animation:pxi-education-t .95s}@keyframes pxi-education-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:rotate(14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:rotate(-62deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(34deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:rotate(5deg)}}}.pxi-education .c{transform-box:view-box;transform-origin:12px 19px}.pxi-education .t{transform-box:view-box;transform-origin:22px 9px}";
  const shapes = "<g class=\"c\"><path d=\"M11.28 3.86A1.6 1.6 0 0 1 12.72 3.86L20.71 7.86A1 1 0 0 1 20.71 9.64L12.72 13.64A1.6 1.6 0 0 1 11.28 13.64L3.29 9.64A1 1 0 0 1 3.29 7.86Z\"/><path d=\"M5.5 11V16C5.5 17.9 8.4 19.5 12 19.5C15.6 19.5 18.5 17.9 18.5 16V11\"/><g class=\"t\"><path d=\"M22 9V15.5\"/></g></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="education" {css} {shapes} {...props} />
