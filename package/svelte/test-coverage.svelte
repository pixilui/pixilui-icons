<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-test-coverage{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-test-coverage *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-test-coverage .u{animation:pxi-test-coverage-u 1.1s}@keyframes pxi-test-coverage-u{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(-1.4px) scale(.24,1.1)}30%{transform:translateY(-1.4px) scale(.24,1.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(.7px) scale(1.06,.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-test-coverage .l{animation:pxi-test-coverage-l 1.1s}@keyframes pxi-test-coverage-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translate(2px,-.6px)}32%{transform:translate(2px,-.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translate(-.8px,.5px)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-test-coverage .r{animation:pxi-test-coverage-r 1.1s}@keyframes pxi-test-coverage-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translate(-2px,-.6px)}32%{transform:translate(-2px,-.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translate(.8px,.5px)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-test-coverage .s{animation:pxi-test-coverage-s 1.1s}@keyframes pxi-test-coverage-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:rotate(10deg) scale(.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:scale(1.06)}80%{transform:none}}}.pxi-test-coverage .u{transform-box:view-box;transform-origin:12px 11.5px}";
  const shapes = "<g class=\"u\"><path class=\"d\" d=\"M2.25 11.5A9.75 9.25 0 0 1 21.75 11.5Z\"/><path d=\"M12 2.25V1.5\"/></g><path class=\"l\" d=\"M10 15.15L7.68 17.47A0.4 0.4 0 0 0 7.68 18.03L10 20.35\"/><path class=\"s\" d=\"M13 14.75L11 20.75\"/><path class=\"r\" d=\"M14 15.15L16.32 17.47A0.4 0.4 0 0 1 16.32 18.03L14 20.35\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="test-coverage" {css} {shapes} {...props} />
