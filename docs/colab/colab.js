/* =========================================================================
   The clip of the test on a phone, and nothing else: everything that moves
   on scrolling is `../docs.js`, loaded before this.

   The clip plays while it is in the window and is paused while it is not, so
   that it is not running behind somebody reading the rest of the page. Under
   reduced motion it is left on its still, with the browser's own controls
   for whoever wants to watch it.
   ========================================================================= */

;(function () {
    "use strict"

    const clip = document.getElementById("clip")
    if (!clip) return

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        clip.controls = true
        return
    }

    new IntersectionObserver(
        (entries) => {
            for (const one of entries) {
                // A browser may refuse to play: the still stays up then.
                if (one.isIntersecting) clip.play().catch(() => {})
                else clip.pause()
            }
        },
        { threshold: 0.35 },
    ).observe(clip)
})()
