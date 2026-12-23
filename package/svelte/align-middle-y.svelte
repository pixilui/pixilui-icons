<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-align-middle-y{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-align-middle-y *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-middle-y .a{animation:pxi-align-middle-y-a .9s}@keyframes pxi-align-middle-y-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(-4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translateY(3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateY(-1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-middle-y .b{animation:pxi-align-middle-y-b .9s}@keyframes pxi-align-middle-y-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translateY(-4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateY(1.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-middle-y .l{animation:pxi-align-middle-y-l .9s}@keyframes pxi-align-middle-y-l{0%,60%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:scale(1.1,1)}94%{transform:none}}}.pxi-align-middle-y .l{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<path class=\"l\" d=\"M21.5 12L19 12M13.75 12L10.25 12M5 12L2.5 12\"/><path class=\"a\" d=\"M17.1 4A1.9 1.9 0 0 1 19 5.9L19 18.1A1.9 1.9 0 0 1 17.1 20L15.65 20A1.9 1.9 0 0 1 13.75 18.1L13.75 5.9A1.9 1.9 0 0 1 15.65 4Z\"/><path class=\"b\" d=\"M8.35 7A1.9 1.9 0 0 1 10.25 8.9L10.25 15.1A1.9 1.9 0 0 1 8.35 17L6.9 17A1.9 1.9 0 0 1 5 15.1L5 8.9A1.9 1.9 0 0 1 6.9 7Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="align-middle-y" {css} {shapes} {...props} />
