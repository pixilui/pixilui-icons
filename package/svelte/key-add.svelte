<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-key-add{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-key-add *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-key-add .k{animation:pxi-key-add-k 1s}@keyframes pxi-key-add-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(-34deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:rotate(22deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:rotate(-6deg)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-key-add .s{animation:pxi-key-add-s 1s}@keyframes pxi-key-add-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(0)}42%{transform:rotate(-180deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:rotate(8deg) scale(1.4)}88%{transform:scale(.97)}}}.pxi-key-add .k{transform-box:view-box;transform-origin:8px 16px}.pxi-key-add .s{transform-box:view-box;transform-origin:5.5px 5.5px}";
  const shapes = "<g class=\"k\"><path d=\"M3.75 16a4.25 4.25 0 1 1 8.5 0a4.25 4.25 0 1 1 -8.5 0Z\"/><path d=\"M11.1 12.9L20 4M16.25 7.75L19 10.5\"/></g><path class=\"s\" d=\"M5.5 3L5.5 8M3 5.5L8 5.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="key-add" {css} {shapes} {...props} />
