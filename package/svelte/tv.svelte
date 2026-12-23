<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-tv{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-tv *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tv .b{animation:pxi-tv-b .95s}@keyframes pxi-tv-b{0%{animation-timing-function:ease-in-out}8%{transform:rotate(-5deg);animation-timing-function:ease-in-out}18%{transform:rotate(5deg);animation-timing-function:ease-in-out}28%{transform:rotate(-4deg);animation-timing-function:ease-in-out}38%{transform:rotate(2deg);animation-timing-function:ease-in-out}48%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tv .a{animation:pxi-tv-a .95s}@keyframes pxi-tv-a{0%{animation-timing-function:ease-in-out}8%{transform:skewX(22deg);animation-timing-function:ease-in-out}18%{transform:skewX(-22deg);animation-timing-function:ease-in-out}28%{transform:skewX(16deg);animation-timing-function:ease-in-out}38%{transform:skewX(-10deg);animation-timing-function:ease-in-out}52%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tv .l{animation:pxi-tv-l .95s}@keyframes pxi-tv-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(1.4,0)}40%{transform:scale(0,.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(1.5,.2);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:scale(1.12,1.15)}90%{transform:none}}}.pxi-tv .b{transform-box:view-box;transform-origin:12px 20.5px}.pxi-tv .a{transform-box:view-box;transform-origin:12px 7px}.pxi-tv .l{transform-box:view-box;transform-origin:12.2px 13.75px}";
  const shapes = "<g class=\"b\"><path d=\"M2.5 11A4 4 0 0 1 6.5 7L17.5 7A4 4 0 0 1 21.5 11L21.5 16.5A4 4 0 0 1 17.5 20.5L6.5 20.5A4 4 0 0 1 2.5 16.5Z\"/><path class=\"a\" d=\"M7.5 2.75L12 7L16.5 2.75\"/></g><path class=\"l\" d=\"M10.08 12.72A1.1 1.1 0 0 1 11.72 11.76L13.57 12.79A1.1 1.1 0 0 1 13.57 14.71L11.72 15.74A1.1 1.1 0 0 1 10.08 14.78Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="tv" {css} {shapes} {...props} />
