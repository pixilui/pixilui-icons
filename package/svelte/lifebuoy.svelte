<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-lifebuoy{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-lifebuoy *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-lifebuoy .l{animation:pxi-lifebuoy-l 1s}@keyframes pxi-lifebuoy-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(1px) rotate(-12deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateY(-1.8px) rotate(64deg) scale(.92);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateY(1.4px) rotate(94deg) scale(1.02,.97);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:translateY(-.8px) rotate(86deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:translateY(.3px) rotate(91deg)}100%{transform:rotate(90deg)}}}.pxi-lifebuoy .l{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<path class=\"l\" d=\"M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0ZM8.25 12a3.75 3.75 0 1 1 7.5 0a3.75 3.75 0 1 1 -7.5 0ZM14.65 9.35L18.54 5.46M14.65 14.65L18.54 18.54M9.35 14.65L5.46 18.54M9.35 9.35L5.46 5.46\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="lifebuoy" {css} {shapes} {...props} />
