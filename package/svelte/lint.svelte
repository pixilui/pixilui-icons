<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-lint{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-lint *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-lint .s{animation:pxi-lint-s 1.05s}@keyframes pxi-lint-s{0%,4%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{stroke-dashoffset:-1;opacity:1}20.1%,26%{stroke-dashoffset:1;opacity:0;animation-timing-function:linear}27%{opacity:1}62%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-lint .w{animation:pxi-lint-w 1.05s}@keyframes pxi-lint-w{0%,26%{transform:none;animation-timing-function:ease-in-out}36%{transform:translateX(-.8px);animation-timing-function:ease-in-out}46%{transform:translateX(.8px);animation-timing-function:ease-in-out}56%{transform:translateX(-.6px);animation-timing-function:ease-in-out}66%{transform:translateX(.4px);animation-timing-function:ease-in-out}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-lint .a{animation:pxi-lint-a 1.05s}@keyframes pxi-lint-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(-.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-lint .b{animation:pxi-lint-b 1.05s}@keyframes pxi-lint-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:none}}}.pxi-lint [pathLength]{stroke-dasharray:1}";
  const shapes = "<path class=\"a\" d=\"M3 5H8.5M12.5 5H21\"/><path class=\"w\" d=\"M3 11.5H14.5\"/><path class=\"s\" pathLength=\"1\" d=\"M3 16.25L4.92 14.75L6.83 16.25L8.75 14.75L10.67 16.25L12.58 14.75L14.5 16.25\"/><path class=\"b\" d=\"M18.5 11.5H21M3 20.75H9.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="lint" {css} {shapes} {...props} />
