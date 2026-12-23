<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-sidebar-open{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-sidebar-open *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sidebar-open .c{animation:pxi-sidebar-open-c .9s}@keyframes pxi-sidebar-open-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateX(-6px) scale(.7);opacity:0}21%{transform:translateX(-3px);opacity:0}30%{transform:translateX(-5px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{opacity:1}60%{transform:translateX(1.6px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sidebar-open .d{animation:pxi-sidebar-open-d .9s}@keyframes pxi-sidebar-open-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateX(-6px) scale(1,.7);opacity:0}21%,24%{transform:translateX(-6px) scale(1,.6);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{opacity:1}54%{transform:translateX(1.8px) scale(1,1.02)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sidebar-open .f{animation:pxi-sidebar-open-f .9s}@keyframes pxi-sidebar-open-f{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateX(1.4px)}70%{transform:none}}}";
  const shapes = "<path class=\"f\" d=\"M2.25 8.25A4.75 4.75 0 0 1 7 3.5L17 3.5A4.75 4.75 0 0 1 21.75 8.25L21.75 15.75A4.75 4.75 0 0 1 17 20.5L7 20.5A4.75 4.75 0 0 1 2.25 15.75Z\"/><path class=\"d\" d=\"M8.75 3.5V20.5\"/><path class=\"c\" d=\"M13.5 9L15.86 11.36A0.9 0.9 0 0 1 15.86 12.64L13.5 15\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="sidebar-open" {css} {shapes} {...props} />
