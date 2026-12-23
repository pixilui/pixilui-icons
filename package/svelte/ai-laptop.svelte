<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ai-laptop{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-laptop *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-laptop .l{animation:pxi-ai-laptop-l .85s}@keyframes pxi-ai-laptop-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:scale(1.08,.03)}34%{transform:scale(1.08,.03);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(.99,1.06)}78%{transform:scale(1,.99)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-laptop .s{animation:pxi-ai-laptop-s .85s}@keyframes pxi-ai-laptop-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(0)}48%{transform:rotate(-90deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:rotate(6deg) scale(1.2)}90%{transform:rotate(-1deg) scale(.97)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-laptop .b{animation:pxi-ai-laptop-b .85s}@keyframes pxi-ai-laptop-b{0%,20%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateY(.8px)}46%{transform:none}}}.pxi-ai-laptop .l{transform-box:view-box;transform-origin:12px 19.75px}";
  const shapes = "<g class=\"l\"><path d=\"M4 7.25A3.25 3.25 0 0 1 7.25 4L16.75 4A3.25 3.25 0 0 1 20 7.25L20 12.75A3.25 3.25 0 0 1 16.75 16L7.25 16A3.25 3.25 0 0 1 4 12.75Z\"/><path class=\"s\" d=\"M12 6.4Q12.86 9.14 15.6 10Q12.86 10.86 12 13.6Q11.14 10.86 8.4 10Q11.14 9.14 12 6.4Z\"/></g><path class=\"b\" d=\"M1.75 19.75H22.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ai-laptop" {css} {shapes} {...props} />
