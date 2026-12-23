<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-git-push{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-git-push *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-push .a{animation:pxi-git-push-a .9s}@keyframes pxi-git-push-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(2.4px) scale(1.05,.9);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateY(-9px);opacity:0}35%{transform:translateY(9px) scale(.7);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{opacity:1}64%{transform:translateY(-1.8px)}84%{transform:translateY(.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-push .c{animation:pxi-git-push-c .9s}@keyframes pxi-git-push-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(1.6px) scale(1.15,.75);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateY(-6px) scale(.9,1.12);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateY(1px) scale(1.06,.92)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-push .l{animation:pxi-git-push-l .9s}@keyframes pxi-git-push-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(1.2px)}34%{transform:translateY(-1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateY(.6px)}78%{transform:none}}}";
  const shapes = "<path class=\"l\" d=\"M3 18.75H8M16 18.75H21\"/><path class=\"c\" d=\"M9 18.75a3 3 0 1 1 6 0a3 3 0 1 1 -6 0Z\"/><path class=\"a\" d=\"M12 12.25L12 3.25M8 6.75L11.36 3.39A0.9 0.9 0 0 1 12.64 3.39L16 6.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="git-push" {css} {shapes} {...props} />
