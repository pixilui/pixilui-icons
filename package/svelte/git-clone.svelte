<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-git-clone{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-git-clone *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-clone .w{animation:pxi-git-clone-w 1.05s}@keyframes pxi-git-clone-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translate(5.2px,-5.2px)}34%{transform:translate(5.2px,-5.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translate(-.9px,.9px) scale(1.02)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-clone .b{animation:pxi-git-clone-b 1.05s}@keyframes pxi-git-clone-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translate(-.6px,.6px)}34%{transform:translate(-.6px,.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translate(.6px,-.6px)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-clone .c{animation:pxi-git-clone-c 1.05s}@keyframes pxi-git-clone-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:scale(.7)}40%{transform:scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1.1)}86%{transform:none}}}";
  const shapes = "<path class=\"b\" d=\"M8.75 4.9A3.5 3.5 0 0 1 11.9 2.5H17.5A4 4 0 0 1 21.5 6.5V12.1A3.5 3.5 0 0 1 19.1 15.25\"/><g class=\"w\"><path d=\"M2.5 11.75A4 4 0 0 1 6.5 7.75L12.25 7.75A4 4 0 0 1 16.25 11.75L16.25 17.5A4 4 0 0 1 12.25 21.5L6.5 21.5A4 4 0 0 1 2.5 17.5Z\"/><g class=\"c\"><path d=\"M7 14.6a2.4 2.4 0 1 1 4.8 0a2.4 2.4 0 1 1 -4.8 0Z\"/><path d=\"M9.4 10.75V12.2M9.4 17V18.5\"/></g></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="git-clone" {css} {shapes} {...props} />
