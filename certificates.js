(function () {
    var certificates = [
        { title: "Oracle Cloud Infrastructure AI Foundations Associate", by: "Oracle, 2025", image: "oracle-certificate.png", link: "https://lnkd.in/p/dK_xEa2f" },
        { title: "AWS Cloud Practitioner Essentials", by: "Amazon Web Services, Dec 2025", image: "aws-cloud-practitioner-certificate.png", link: "" },
        { title: "Introduction to Model Context Protocol", by: "Anthropic, Mar 31, 2026", image: "model-context-protocol-certificate.png", link: "https://verify.skilljar.com/c/faa68xpcmsxx" },
        { title: "Claude Code in Action", by: "Anthropic on Skilljar, Mar 31, 2026", image: "claude-code-in-action-certificate.png", link: "https://verify.skilljar.com/c/9pj5zach7m38" }
    ];
    var dialog = document.getElementById("certDlg");
    var current = 0;

    function show(index) {
        current = (index + certificates.length) % certificates.length;
        var certificate = certificates[current];
        document.getElementById("certCount").textContent = "Certificate " + (current + 1) + " of " + certificates.length;
        document.getElementById("certTitle").textContent = certificate.title;
        document.getElementById("certBy").textContent = certificate.by;

        var frame = document.getElementById("certFrame");
        var image = document.createElement("img");
        image.src = certificate.image;
        image.alt = certificate.title;
        frame.replaceChildren(image);

        var link = document.getElementById("certLink");
        link.hidden = !certificate.link;
        if (certificate.link) {
            link.href = certificate.link;
        }
    }

    document.querySelectorAll(".cert").forEach(function (button) {
        button.addEventListener("click", function () {
            show(Number(button.dataset.i));
            dialog.showModal();
        });
    });

    document.getElementById("certPrev").addEventListener("click", function () {
        show(current - 1);
    });
    document.getElementById("certNext").addEventListener("click", function () {
        show(current + 1);
    });
    document.getElementById("certClose").addEventListener("click", function () {
        dialog.close();
    });
    dialog.addEventListener("click", function (event) {
        if (event.target === dialog) {
            dialog.close();
        }
    });
    dialog.addEventListener("keydown", function (event) {
        if (event.key === "ArrowRight") {
            show(current + 1);
        }
        if (event.key === "ArrowLeft") {
            show(current - 1);
        }
    });
})();
