<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-thermometer{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-thermometer *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-thermometer .m{animation:pxi-thermometer-m .95s}@keyframes pxi-thermometer-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(1,.25)}32%{transform:scale(1,.25);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:scale(1,1.24)}76%{transform:scale(1,1.24);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-thermometer .b{animation:pxi-thermometer-b .95s}@keyframes pxi-thermometer-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(.7)}32%{transform:scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1.25)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-thermometer .t{animation:pxi-thermometer-t .95s}@keyframes pxi-thermometer-t{0%,56%{transform:none;animation-timing-function:ease-in-out}61%{transform:rotate(3deg);animation-timing-function:ease-in-out}66%{transform:rotate(-3deg);animation-timing-function:ease-in-out}71%{transform:rotate(2.4deg);animation-timing-function:ease-in-out}76%{transform:rotate(-1.6deg);animation-timing-function:ease-in-out}82%{transform:none}}}.pxi-thermometer .m{transform-box:view-box;transform-origin:12px 15.5px}.pxi-thermometer .t{transform-box:view-box;transform-origin:12px 21.75px}";
  const shapes = "<g class=\"t\"><path d=\"M9 13.25V5.5A3 3 0 0 1 15 5.5V13.25A5 5 0 1 1 9 13.25Z\"/><path class=\"b\" d=\"M10.5 17.25a1.5 1.5 0 1 1 3 0a1.5 1.5 0 1 1 -3 0Z\"/><path class=\"m\" d=\"M12 15.5V8\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="thermometer" {css} {shapes} {...props} />
