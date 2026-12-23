<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-container{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-container *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-container .c{animation:pxi-container-c .9s}@keyframes pxi-container-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateY(-3.4px) rotate(-4deg);animation-timing-function:ease-in-out}44%{transform:translateY(-3.4px) rotate(3.5deg);animation-timing-function:ease-in-out}58%{transform:translateY(-3px) rotate(-1deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}74%{transform:translateY(.8px) scale(1.02,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:translateY(-.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-container .r{animation:pxi-container-r .9s}@keyframes pxi-container-r{0%,72%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:scale(1,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}92%{transform:scale(1,1.06)}}}.pxi-container .c{transform-box:view-box;transform-origin:12px 18px}";
  const shapes = "<g class=\"c\"><path d=\"M2 8.75A2.75 2.75 0 0 1 4.75 6L19.25 6A2.75 2.75 0 0 1 22 8.75L22 15.25A2.75 2.75 0 0 1 19.25 18L4.75 18A2.75 2.75 0 0 1 2 15.25Z\"/><path class=\"r\" style=\"--i:0\" d=\"M6 9.25L6 14.75\"/><path class=\"r\" style=\"--i:1\" d=\"M10 9.25L10 14.75\"/><path class=\"r\" style=\"--i:2\" d=\"M14 9.25L14 14.75\"/><path class=\"r\" style=\"--i:3\" d=\"M18 9.25L18 14.75\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="container" {css} {shapes} {...props} />
