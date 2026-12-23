<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-file-video{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-file-video *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-video .t{animation:pxi-file-video-t .8s}@keyframes pxi-file-video-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(-.8px) scale(.88);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateX(5px) scale(.8);opacity:0}35%{transform:translateX(-5px) scale(.8);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{opacity:1}64%{transform:translateX(.8px) scale(1.1)}82%{transform:translateX(-.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-video .p{animation:pxi-file-video-p .8s}@keyframes pxi-file-video-p{0%,20%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translateX(.7px) rotate(1deg)}50%{transform:translateX(-.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateX(.4px)}84%{transform:none}}}.pxi-file-video .p{transform-box:view-box;transform-origin:12px 21.5px}";
  const shapes = "<g class=\"p\"><path d=\"M4.25 6.75A4.25 4.25 0 0 1 8.5 2.5L12.75 2.5A1.2 1.2 0 0 1 13.6 2.85L19.4 8.65A1.2 1.2 0 0 1 19.75 9.5L19.75 17.25A4.25 4.25 0 0 1 15.5 21.5L8.5 21.5A4.25 4.25 0 0 1 4.25 17.25Z\"/><path class=\"f\" d=\"M13.25 2.75L13.25 7A2 2 0 0 0 15.25 9L19.5 9\"/></g><path class=\"t\" d=\"M9.7 13.94A1.14 1.14 0 0 1 11.39 12.94L13.31 14A1.14 1.14 0 0 1 13.31 16L11.39 17.06A1.14 1.14 0 0 1 9.7 16.06Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="file-video" {css} {shapes} {...props} />
