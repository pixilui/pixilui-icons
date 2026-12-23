<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-shift-key{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-shift-key *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-shift-key .a{animation:pxi-shift-key-a .85s}@keyframes pxi-shift-key-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(1.2px) scale(1.16,.62)}28%{transform:translateY(1.2px) scale(1.16,.62);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateY(-4px) scale(.9,1.14);animation-timing-function:cubic-bezier(.55,0,1,.45)}66%{transform:translateY(.6px) scale(1.06,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:none}}}.pxi-shift-key .a{transform-box:view-box;transform-origin:12px 20.5px}";
  const shapes = "<path class=\"a\" d=\"M10.98 3.82A1.4 1.4 0 0 1 13.02 3.82L19.37 10.53A1.02 1.02 0 0 1 18.62 12.25L16.85 12.25A0.6 0.6 0 0 0 16.25 12.85L16.25 18.5A2 2 0 0 1 14.25 20.5L9.75 20.5A2 2 0 0 1 7.75 18.5L7.75 12.85A0.6 0.6 0 0 0 7.15 12.25L5.38 12.25A1.02 1.02 0 0 1 4.63 10.53Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="shift-key" {css} {shapes} {...props} />
