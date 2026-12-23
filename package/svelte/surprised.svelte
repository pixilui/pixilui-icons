<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-surprised{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-surprised *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-surprised .f{animation:pxi-surprised-f .95s}@keyframes pxi-surprised-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(1px) scale(1.06,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:translateY(-2px) scale(.96,1.04);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateY(.5px) scale(1.03,.97)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-surprised .m{animation:pxi-surprised-m .95s}@keyframes pxi-surprised-m{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(.35)}24%{transform:scale(.35);animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:scale(1.2,1.45)}60%{transform:scale(1.15,1.35);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-surprised .e{animation:pxi-surprised-e .95s}@keyframes pxi-surprised-e{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(1px) scale(1,.15)}24%{transform:translateY(1px) scale(1,.15);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateY(-1.2px) scale(1.35,1.7)}60%{transform:translateY(-1px) scale(1.2,1.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-surprised .f{transform-box:view-box;transform-origin:12px 21px}";
  const shapes = "<g class=\"f\"><path d=\"M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z\"/><path class=\"e\" d=\"M8.75 8.25V9.75M15.25 8.25V9.75\"/><path class=\"m\" d=\"M9.9 15.25a2.1 2.1 0 1 1 4.2 0a2.1 2.1 0 1 1 -4.2 0Z\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="surprised" {css} {shapes} {...props} />
