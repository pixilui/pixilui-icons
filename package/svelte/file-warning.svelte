<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-file-warning{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-file-warning *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-warning .a{animation:pxi-file-warning-a .9s}@keyframes pxi-file-warning-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(-3px) scale(1,.3);opacity:0}17%,26%{transform:translateY(-9px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{opacity:1}42%{transform:translateY(1.4px) scale(1.2,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(-.8px)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-warning .d{animation:pxi-file-warning-d .9s}@keyframes pxi-file-warning-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(0)}42%{transform:scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1.8)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-warning .p{animation:pxi-file-warning-p .9s}@keyframes pxi-file-warning-p{0%,38%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateY(0) scale(1.12,.82);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:rotate(-4deg) scale(.96,1.06);animation-timing-function:ease-in-out}70%{transform:rotate(3deg);animation-timing-function:ease-in-out}80%{transform:rotate(-1deg)}90%{transform:none}}}.pxi-file-warning .p{transform-box:view-box;transform-origin:12px 21.5px}.pxi-file-warning .a{transform-box:view-box;transform-origin:12px 15.25px}";
  const shapes = "<g class=\"p\"><path d=\"M4.25 6.75A4.25 4.25 0 0 1 8.5 2.5L12.75 2.5A1.2 1.2 0 0 1 13.6 2.85L19.4 8.65A1.2 1.2 0 0 1 19.75 9.5L19.75 17.25A4.25 4.25 0 0 1 15.5 21.5L8.5 21.5A4.25 4.25 0 0 1 4.25 17.25Z\"/><path class=\"f\" d=\"M13.25 2.75L13.25 7A2 2 0 0 0 15.25 9L19.5 9\"/></g><path class=\"a\" d=\"M12 11.75V15.25\"/><path class=\"d\" d=\"M11.7 18.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 18.25L12.01 18.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="file-warning" {css} {shapes} {...props} />
