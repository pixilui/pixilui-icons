<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-backpack{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-backpack *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-backpack .b{animation:pxi-backpack-b 1s}@keyframes pxi-backpack-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(1.08,.82);animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translateY(-2.4px) rotate(-9deg) scale(.94,1.07);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translateY(.6px) rotate(0deg) scale(1.07,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(-1px) rotate(4deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}72%{transform:translateY(.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-backpack .p{animation:pxi-backpack-p 1s}@keyframes pxi-backpack-p{0%,40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(1.1,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:scale(.97,1.1)}82%{transform:none}}}.pxi-backpack .b{transform-box:view-box;transform-origin:12px 21.5px}.pxi-backpack .p{transform-box:view-box;transform-origin:12px 21.5px}";
  const shapes = "<g class=\"b\"><path d=\"M4.75 11A7.25 7.25 0 0 1 19.25 11V18.25A3.25 3.25 0 0 1 16 21.5H8A3.25 3.25 0 0 1 4.75 18.25Z\"/><path d=\"M9 4.4V3.9A1.65 1.65 0 0 1 10.65 2.25H13.35A1.65 1.65 0 0 1 15 3.9V4.4\"/><path d=\"M9.25 9H14.75\"/><path class=\"p\" d=\"M8 21.5V15.5A2 2 0 0 1 10 13.5H14A2 2 0 0 1 16 15.5V21.5M8 17H16\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="backpack" {css} {shapes} {...props} />
