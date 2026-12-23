<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-branch-switch{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-branch-switch *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-branch-switch .r{animation:pxi-branch-switch-r 1s}@keyframes pxi-branch-switch-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(-1.6px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateX(5px);opacity:0}35%{transform:translateX(-5px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}66%{transform:translateX(.8px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-branch-switch .l{animation:pxi-branch-switch-l 1s}@keyframes pxi-branch-switch-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(1.6px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateX(-5px);opacity:0}35%{transform:translateX(5px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}66%{transform:translateX(-.8px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-branch-switch .a{animation:pxi-branch-switch-a 1s}@keyframes pxi-branch-switch-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translateY(3.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-branch-switch .b{animation:pxi-branch-switch-b 1s}@keyframes pxi-branch-switch-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translateY(-3.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:none}}}";
  const shapes = "<g class=\"a\"><path d=\"M2.25 6.5a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0ZM4.75 9V21.5\"/></g><g class=\"b\"><path d=\"M16.75 17.5a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0ZM19.25 15V2.5\"/></g><path class=\"r\" d=\"M9.25 6.5L14.5 6.5M12.7 4.3L14.62 6.22A0.4 0.4 0 0 1 14.62 6.78L12.7 8.7\"/><path class=\"l\" d=\"M14.75 17.5L9.5 17.5M11.3 15.3L9.38 17.22A0.4 0.4 0 0 0 9.38 17.78L11.3 19.7\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="branch-switch" {css} {shapes} {...props} />
