<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-eject{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-eject *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-eject .a{animation:pxi-eject-a .85s}@keyframes pxi-eject-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(1.6px) scale(1.08,.62);animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translateY(-3px) scale(.94,1.14);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(.6px) scale(1.03,.95)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-eject .l{animation:pxi-eject-l .85s}@keyframes pxi-eject-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(1px) scale(1.05,1);animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:translateY(-.8px) scale(.85,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:none}}}.pxi-eject .a{transform-box:view-box;transform-origin:12px 14.75px}";
  const shapes = "<path class=\"a\" d=\"M10.76 5.52A1.6 1.6 0 0 1 13.24 5.52L18.63 12.14A1.6 1.6 0 0 1 17.38 14.75L6.62 14.75A1.6 1.6 0 0 1 5.37 12.14Z\"/><path class=\"l\" d=\"M4 19.75H20\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="eject" {css} {shapes} {...props} />
