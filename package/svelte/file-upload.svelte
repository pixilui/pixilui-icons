<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-file-upload{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-file-upload *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-upload .a{animation:pxi-file-upload-a .8s}@keyframes pxi-file-upload-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(1.3px) scale(1.05,.88);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(-7px);opacity:0}37%{transform:translateY(6px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}68%{transform:translateY(-.9px)}84%{transform:translateY(.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-upload .p{animation:pxi-file-upload-p .8s}@keyframes pxi-file-upload-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(1.02,.96)}24%{transform:scale(1.02,.96);animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:translateY(-1.4px) scale(.98,1.03);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateY(.4px)}84%{transform:none}}}.pxi-file-upload .p{transform-box:view-box;transform-origin:12px 21.5px}";
  const shapes = "<g class=\"p\"><path d=\"M4.25 6.75A4.25 4.25 0 0 1 8.5 2.5L12.75 2.5A1.2 1.2 0 0 1 13.6 2.85L19.4 8.65A1.2 1.2 0 0 1 19.75 9.5L19.75 17.25A4.25 4.25 0 0 1 15.5 21.5L8.5 21.5A4.25 4.25 0 0 1 4.25 17.25Z\"/><path class=\"f\" d=\"M13.25 2.75L13.25 7A2 2 0 0 0 15.25 9L19.5 9\"/></g><path class=\"a\" d=\"M12 18.2L12 12M9.4 14.2L11.51 12.09A0.7 0.7 0 0 1 12.49 12.09L14.6 14.2\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="file-upload" {css} {shapes} {...props} />
