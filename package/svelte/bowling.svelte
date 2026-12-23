<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-bowling{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bowling *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bowling .b{animation:pxi-bowling-b 1.05s}@keyframes pxi-bowling-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(-1.6px) rotate(-50deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateX(3.4px) rotate(120deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateX(-.6px) rotate(-10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bowling .p{animation:pxi-bowling-p 1.05s}@keyframes pxi-bowling-p{0%,30%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translate(.6px,-1.6px) rotate(20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(-15deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:rotate(-4deg)}96%{transform:none}}}.pxi-bowling .b{transform-box:view-box;transform-origin:7px 16.25px}.pxi-bowling .p{transform-box:view-box;transform-origin:17px 21.25px}";
  const shapes = "<g class=\"b\"><path d=\"M2 16.25a5 5 0 1 1 10 0a5 5 0 1 1 -10 0Z\"/><path d=\"M5.7 13.9a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6 13.9L6.01 13.9M8.3 13.7a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM8.6 13.7L8.61 13.7M7.6 16a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7.9 16L7.91 16\"/></g><g class=\"p\"><path d=\"M17 2.75A2.3 2.3 0 0 1 19.2 5.7C18.8 7 18.8 7.9 19.3 9.1C20.6 12 21 16.5 19.1 20.1A1.9 1.9 0 0 1 17.4 21.25H16.6A1.9 1.9 0 0 1 14.9 20.1C13 16.5 13.4 12 14.7 9.1C15.2 7.9 15.2 7 14.8 5.7A2.3 2.3 0 0 1 17 2.75Z\"/><path d=\"M15 8.4H19\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="bowling" {css} {shapes} {...props} />
