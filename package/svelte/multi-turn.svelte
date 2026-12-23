<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-multi-turn{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-multi-turn *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-multi-turn .a{animation:pxi-multi-turn-a 1.15s}@keyframes pxi-multi-turn-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:translateX(-4px) scale(.3);opacity:0}13%,16%{transform:translateX(-3px) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{opacity:1}40%{transform:scale(1.05)}54%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-multi-turn .b{animation:pxi-multi-turn-b 1.15s}@keyframes pxi-multi-turn-b{0%,4%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateX(4px) scale(.3);opacity:0}34%{transform:translateX(3px) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{opacity:1}58%{transform:scale(1.05)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-multi-turn .c{animation:pxi-multi-turn-c 1.15s}@keyframes pxi-multi-turn-c{0%,8%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateX(-4px) scale(.3);opacity:0}52%{transform:translateX(-3px) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{opacity:1}76%{transform:scale(1.06)}90%{transform:none}}}.pxi-multi-turn .a{transform-box:view-box;transform-origin:2.25px 7.25px}.pxi-multi-turn .b{transform-box:view-box;transform-origin:21.75px 14.5px}.pxi-multi-turn .c{transform-box:view-box;transform-origin:2.25px 21.75px}";
  const shapes = "<path class=\"a\" d=\"M2.25 4.65A2.4 2.4 0 0 1 4.65 2.25L12.35 2.25A2.4 2.4 0 0 1 14.75 4.65L14.75 4.85A2.4 2.4 0 0 1 12.35 7.25L4.65 7.25A2.4 2.4 0 0 1 2.25 4.85Z\"/><path class=\"b\" d=\"M8.25 11.9A2.4 2.4 0 0 1 10.65 9.5L19.35 9.5A2.4 2.4 0 0 1 21.75 11.9L21.75 12.1A2.4 2.4 0 0 1 19.35 14.5L10.65 14.5A2.4 2.4 0 0 1 8.25 12.1Z\"/><path class=\"c\" d=\"M2.25 19.15A2.4 2.4 0 0 1 4.65 16.75L9.35 16.75A2.4 2.4 0 0 1 11.75 19.15L11.75 19.35A2.4 2.4 0 0 1 9.35 21.75L4.65 21.75A2.4 2.4 0 0 1 2.25 19.35Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="multi-turn" {css} {shapes} {...props} />
