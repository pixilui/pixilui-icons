<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-cut{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cut *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cut .s{animation:pxi-cut-s .8s}@keyframes pxi-cut-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(.9px);animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translateY(-1.1px)}54%{transform:translateY(-.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:translateY(-1.7px);animation-timing-function:cubic-bezier(.45,0,.2,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cut .a{animation:pxi-cut-a .8s}@keyframes pxi-cut-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(15deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:rotate(-17deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:rotate(9deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}66%{transform:rotate(-17deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:rotate(1deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cut .b{animation:pxi-cut-b .8s}@keyframes pxi-cut-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-15deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:rotate(17deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:rotate(-9deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}66%{transform:rotate(17deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:rotate(-1deg)}}}.pxi-cut .a{transform-box:view-box;transform-origin:12px 10px}.pxi-cut .b{transform-box:view-box;transform-origin:12px 10px}";
  const shapes = "<g class=\"s\"><g class=\"a\"><path d=\"M3.25 18.4a2.85 2.85 0 1 1 5.7 0a2.85 2.85 0 1 1 -5.7 0Z\"/><path d=\"M7.75 16.05L17.1 2.75\"/></g><g class=\"b\"><path d=\"M15.05 18.4a2.85 2.85 0 1 1 5.7 0a2.85 2.85 0 1 1 -5.7 0Z\"/><path d=\"M16.25 16.05L6.9 2.75\"/></g></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="cut" {css} {shapes} {...props} />
