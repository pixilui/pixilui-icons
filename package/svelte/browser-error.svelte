<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-browser-error{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-browser-error *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-browser-error .w{animation:pxi-browser-error-w .9s}@keyframes pxi-browser-error-w{0%{animation-timing-function:ease-in-out}9%{transform:translateX(-2.6px) rotate(-4deg);animation-timing-function:ease-in-out}21%{transform:translateX(2.6px) rotate(4deg);animation-timing-function:ease-in-out}33%{transform:translateX(-2px) rotate(-3deg);animation-timing-function:ease-in-out}44%{transform:translateX(1.2px) rotate(2deg);animation-timing-function:ease-in-out}56%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-browser-error .e{animation:pxi-browser-error-e .9s}@keyframes pxi-browser-error-e{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:translateY(-2px) scale(1,0)}44%{transform:scale(1,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:scale(1.1,1.5)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-browser-error .o{animation:pxi-browser-error-o .9s}@keyframes pxi-browser-error-o{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(0)}52%{transform:translateY(-4px) scale(0);animation-timing-function:cubic-bezier(.55,0,1,.45)}70%{transform:translateY(.8px) scale(1.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:none}}}.pxi-browser-error .e{transform-box:view-box;transform-origin:12px 14.75px}";
  const shapes = "<g class=\"w\"><path d=\"M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16ZM3 8.75H21\"/><path d=\"M6.2 5.9a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6.5 5.9L6.51 5.9M8.95 5.9a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9.25 5.9L9.26 5.9\"/></g><path class=\"e\" d=\"M12 11.75V14.75\"/><path class=\"o\" d=\"M11.7 17.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 17.75L12.01 17.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="browser-error" {css} {shapes} {...props} />
