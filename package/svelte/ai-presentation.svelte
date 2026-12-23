<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ai-presentation{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-presentation *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-presentation .s{animation:pxi-ai-presentation-s 1.05s}@keyframes pxi-ai-presentation-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(1,.62)}26%{transform:scale(1,.62);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(1,1.1)}70%{transform:scale(1,.97)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-presentation .k{animation:pxi-ai-presentation-k 1.05s}@keyframes pxi-ai-presentation-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translate(.6px,-1.4px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{transform:translate(-6px,-3px) scale(.6);opacity:0}29%{transform:translateX(6px) rotate(90deg) scale(.6);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{opacity:1}66%{transform:translateX(-.6px) rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-presentation .b{animation:pxi-ai-presentation-b 1.05s}@keyframes pxi-ai-presentation-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:translateY(-.6px)}56%{transform:none}}}.pxi-ai-presentation .s{transform-box:view-box;transform-origin:12px 3.5px}";
  const shapes = "<path class=\"b\" d=\"M2.25 3.5H21.75\"/><path d=\"M12 16.5V18.25L8.25 21.5M12 18.25L15.75 21.5\"/><path class=\"s\" d=\"M3.75 3.5V13.5A3 3 0 0 0 6.75 16.5H17.25A3 3 0 0 0 20.25 13.5V3.5\"/><path class=\"k\" d=\"M12 6.4Q12.72 9.28 15.6 10Q12.72 10.72 12 13.6Q11.28 10.72 8.4 10Q11.28 9.28 12 6.4Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ai-presentation" {css} {shapes} {...props} />
