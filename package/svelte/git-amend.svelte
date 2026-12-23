<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-git-amend{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-git-amend *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-amend .w{animation:pxi-git-amend-w 1.15s}@keyframes pxi-git-amend-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translate(-6px,3px) rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translate(-4.6px,4.4px) rotate(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translate(-7.4px,4px) rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translate(-5px,5px) rotate(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translate(.4px,-.6px)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-amend .n{animation:pxi-git-amend-n 1.15s}@keyframes pxi-git-amend-n{0%,22%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:rotate(20deg) scale(1.06,.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:rotate(-10deg) scale(.9,1.06);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:scale(1.1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-amend .l{animation:pxi-git-amend-l 1.15s}@keyframes pxi-git-amend-l{0%,24%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateX(.5px)}80%{transform:none}}}.pxi-git-amend .w{transform-box:view-box;transform-origin:13px 12px}";
  const shapes = "<path class=\"l\" d=\"M1.75 17.75H5M12.25 17.75H21.75\"/><path class=\"n\" d=\"M5.2 17.75a3.4 3.4 0 1 1 6.8 0a3.4 3.4 0 1 1 -6.8 0Z\"/><g class=\"w\"><path d=\"M18.43 3.85A1.4 1.4 0 0 1 20.41 3.85L20.9 4.34A1.4 1.4 0 0 1 20.9 6.32L16.39 10.84A0.5 0.5 0 0 1 16.17 10.96L13.71 11.66A0.5 0.5 0 0 1 13.09 11.04L13.79 8.58A0.5 0.5 0 0 1 13.91 8.36Z\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="git-amend" {css} {shapes} {...props} />
