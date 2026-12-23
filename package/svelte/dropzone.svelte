<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-dropzone{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-dropzone *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dropzone .f{animation:pxi-dropzone-f 1.05s}@keyframes pxi-dropzone-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(-1.4px) rotate(-7deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateY(4.4px) rotate(0deg) scale(1.05,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(3.4px)}66%{transform:translateY(3.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dropzone .z{animation:pxi-dropzone-z 1.05s}@keyframes pxi-dropzone-z{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(1.06)}36%{transform:scale(1.06);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateY(1px) scale(1.08,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(.98,1.03)}86%{transform:none}}}.pxi-dropzone .z{transform-box:view-box;transform-origin:12px 21.5px}";
  const shapes = "<path class=\"f\" d=\"M8 4.5A2.25 2.25 0 0 1 10.25 2.25L12.92 2.25A0.8 0.8 0 0 1 13.48 2.48L16.02 5.02A0.8 0.8 0 0 1 16.25 5.58L16.25 10.75A2.25 2.25 0 0 1 14 13L10.25 13A2.25 2.25 0 0 1 8 10.75Z\"/><path class=\"z\" d=\"M3 11.5V14M3 17.4A4 4 0 0 0 6.6 21.2M10.25 21.5H13.75M17.4 21.2A4 4 0 0 0 21 17.4M21 14V11.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="dropzone" {css} {shapes} {...props} />
