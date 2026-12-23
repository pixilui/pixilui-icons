<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-roadblock{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-roadblock *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-roadblock .b{animation:pxi-roadblock-b 1s}@keyframes pxi-roadblock-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(-3px) rotate(-8deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(1.4px) rotate(2deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateY(-1px) rotate(-3deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:translateY(.6px) rotate(1deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-roadblock .l{animation:pxi-roadblock-l 1s}@keyframes pxi-roadblock-l{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:scale(1.06,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(.99,1.03)}74%{transform:none}}}.pxi-roadblock .b{transform-box:view-box;transform-origin:5px 9.4px}.pxi-roadblock .l{transform-box:view-box;transform-origin:12px 20.5px}";
  const shapes = "<g class=\"b\"><path d=\"M2.25 8A2 2 0 0 1 4.25 6L19.75 6A2 2 0 0 1 21.75 8L21.75 10.75A2 2 0 0 1 19.75 12.75L4.25 12.75A2 2 0 0 1 2.25 10.75Z\"/><path d=\"M9.25 6L5.75 12.75M14.25 6L10.75 12.75M19.25 6L15.75 12.75\"/></g><path class=\"l\" d=\"M6 12.75V20.5M18 12.75V20.5M3.5 20.5H8.5M15.5 20.5H20.5M6 6V3.5M18 6V3.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="roadblock" {css} {shapes} {...props} />
