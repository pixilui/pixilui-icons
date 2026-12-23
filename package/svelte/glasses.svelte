<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-glasses{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-glasses *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-glasses .g{animation:pxi-glasses-g 1.05s}@keyframes pxi-glasses-g{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateY(3.6px) rotate(-9deg)}40%{transform:translateY(3.6px) rotate(-9deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateY(-2px) rotate(4deg) scale(1.03)}74%{transform:translateY(.4px) rotate(-1deg)}90%{transform:none}}}.pxi-glasses .g{transform-box:view-box;transform-origin:12px 14px}";
  const shapes = "<g class=\"g\"><path d=\"M2.6 14.5a3.9 3.9 0 1 1 7.8 0a3.9 3.9 0 1 1 -7.8 0Z\"/><path d=\"M13.6 14.5a3.9 3.9 0 1 1 7.8 0a3.9 3.9 0 1 1 -7.8 0Z\"/><path d=\"M10.25 13.6A2.6 2.6 0 0 1 13.75 13.6M2.75 13.5L4.5 7A2 2 0 0 1 6.4 5.5H7M21.25 13.5L19.5 7A2 2 0 0 0 17.6 5.5H17\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="glasses" {css} {shapes} {...props} />
