<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-shovel{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-shovel *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-shovel .s{animation:pxi-shovel-s 1.05s}@keyframes pxi-shovel-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translate(1.4px,-1.4px) rotate(6deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:translate(-1.2px,1.2px)}38%{transform:translate(-1.2px,1.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translate(1px,-1.6px) rotate(26deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(-5deg)}92%{transform:none}}}.pxi-shovel .s{transform-box:view-box;transform-origin:8px 16px}";
  const shapes = "<g class=\"s\"><path d=\"M10.4 13.6L18.75 5.25M16.5 3L21 7.5\"/><path d=\"M12.75 16L8 11.25C5 12.4 3.25 14 3.25 16.5V20.75H7.5C10 20.75 11.6 19 12.75 16Z\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="shovel" {css} {shapes} {...props} />
