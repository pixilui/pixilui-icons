<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-bandage{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bandage *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bandage .b{animation:pxi-bandage-b .95s}@keyframes pxi-bandage-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:rotate(-52deg) scale(1.1)}28%{transform:rotate(-52deg) scale(1.1);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:rotate(8deg) scale(.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:rotate(-3deg) scale(1.05)}78%{transform:none}}}.pxi-bandage .b{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<g class=\"b\"><path d=\"M4.58 19.07A3.75 3.75 0 0 1 4.58 13.77L13.77 4.58A3.75 3.75 0 0 1 19.07 4.58L19.42 4.93A3.75 3.75 0 0 1 19.42 10.23L10.23 19.42A3.75 3.75 0 0 1 4.93 19.42Z\"/><path d=\"M6.7 11.65L12.35 17.3M11.65 6.7L17.3 12.35\"/><path d=\"M11.7 10.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 10.5L12.01 10.5M11.7 13.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 13.5L12.01 13.5M10.2 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM10.5 12L10.51 12M13.2 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM13.5 12L13.51 12\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="bandage" {css} {shapes} {...props} />
