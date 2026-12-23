<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-sidebar-close{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-sidebar-close *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sidebar-close .c{animation:pxi-sidebar-close-c .9s}@keyframes pxi-sidebar-close-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(2px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateX(-8px);opacity:0}35%{transform:translateX(4px) scale(.6);opacity:0}48%{transform:translateX(4px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{opacity:1}74%{transform:translateX(-1px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sidebar-close .d{animation:pxi-sidebar-close-d .9s}@keyframes pxi-sidebar-close-d{0%,8%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translateX(-6.5px) scale(1,.6);opacity:0}33%,48%{transform:translateX(-6.5px) scale(1,.6);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{opacity:1}74%{transform:translateX(.8px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sidebar-close .f{animation:pxi-sidebar-close-f .9s}@keyframes pxi-sidebar-close-f{0%,24%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:translateX(-1.6px)}56%{transform:translateX(.4px)}74%{transform:none}}}";
  const shapes = "<path class=\"f\" d=\"M2.25 8.25A4.75 4.75 0 0 1 7 3.5L17 3.5A4.75 4.75 0 0 1 21.75 8.25L21.75 15.75A4.75 4.75 0 0 1 17 20.5L7 20.5A4.75 4.75 0 0 1 2.25 15.75Z\"/><path class=\"d\" d=\"M8.75 3.5V20.5\"/><path class=\"c\" d=\"M16.5 9L14.14 11.36A0.9 0.9 0 0 0 14.14 12.64L16.5 15\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="sidebar-close" {css} {shapes} {...props} />
