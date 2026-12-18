(function () {
    "use strict";

    /* Galeries photos (page BMW) : miniatures, flèches et clavier */
    document.querySelectorAll("[data-gallery]").forEach(function (gallery) {
        var main = gallery.querySelector(".gallery-main");
        var thumbs = Array.prototype.slice.call(gallery.querySelectorAll(".thumb"));
        var index = Math.max(0, thumbs.findIndex(function (t) { return t.classList.contains("active"); }));

        function show(i) {
            index = (i + thumbs.length) % thumbs.length;
            var img = thumbs[index].querySelector("img");
            main.src = img.getAttribute("src");
            main.alt = img.alt;
            thumbs.forEach(function (t, n) {
                t.classList.toggle("active", n === index);
                t.setAttribute("aria-current", n === index ? "true" : "false");
            });
        }

        thumbs.forEach(function (t, n) { t.addEventListener("click", function () { show(n); }); });
        gallery.querySelector(".prev").addEventListener("click", function () { show(index - 1); });
        gallery.querySelector(".next").addEventListener("click", function () { show(index + 1); });
        gallery.addEventListener("keydown", function (e) {
            if (e.key === "ArrowLeft") show(index - 1);
            if (e.key === "ArrowRight") show(index + 1);
        });
    });

    /* Photo introuvable : on affiche un cadre « bientôt disponible » */
    document.querySelectorAll(".model-media .model-image").forEach(function (img) {
        function markMissing() { img.closest(".model-media").classList.add("is-missing"); }
        if (img.complete && img.naturalWidth === 0) markMissing();
        else img.addEventListener("error", markMissing);
    });
})();
