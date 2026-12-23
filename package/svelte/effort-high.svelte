<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-effort-high{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-effort-high *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-effort-high .k{animation:pxi-effort-high-k 1.15s}@keyframes pxi-effort-high-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(.88)}32%{transform:scale(.88);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:scale(1.06);animation-timing-function:ease-in-out}76%{transform:scale(1.03)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-effort-high .h{animation:pxi-effort-high-h 1.15s}@keyframes pxi-effort-high-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-240deg)}30%{transform:rotate(-240deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}66%{transform:rotate(9deg);animation-timing-function:ease-in-out}76%{transform:rotate(-6deg);animation-timing-function:ease-in-out}86%{transform:rotate(3deg)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-effort-high .t{animation:pxi-effort-high-t .62s calc(var(--i)*90ms)}@keyframes pxi-effort-high-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(.3);opacity:.2}40%{transform:scale(.3);opacity:.2;animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:scale(2);opacity:1}100%{transform:scale(1)}}}.pxi-effort-high .h{transform-box:view-box;transform-origin:12px 13px}";
  const shapes = "<path class=\"k\" d=\"M5.5 13a6.5 6.5 0 1 1 13 0a6.5 6.5 0 1 1 -13 0Z\"/><path class=\"h\" d=\"M15.55 15.05L13.39 13.8\"/><path class=\"t\" style=\"--i:0\" d=\"M2.99 18.2L3.69 17.8\"/><path class=\"t\" style=\"--i:1\" d=\"M2.99 7.8L3.69 8.2\"/><path class=\"t\" style=\"--i:2\" d=\"M12 2.6L12 3.4\"/><path class=\"t\" style=\"--i:3\" d=\"M21.01 7.8L20.31 8.2\"/><path class=\"t\" style=\"--i:4\" d=\"M21.01 18.2L20.31 17.8\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="effort-high" {css} {shapes} {...props} />
