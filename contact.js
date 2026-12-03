(function () {
    var byId = function (id) {
        return document.getElementById(id);
    };
    var dialog = byId("mailDlg");

    byId("copyMail").addEventListener("click", function () {
        var email = "mathewjackson109@gmail.com";
        var button = this;
        function done() {
            button.textContent = "Copied";
            setTimeout(function () {
                button.textContent = "Copy email";
            }, 2000);
        }
        function fallback() {
            var input = document.createElement("textarea");
            input.value = email;
            input.style.position = "fixed";
            input.style.opacity = "0";
            document.body.appendChild(input);
            input.select();
            try {
                document.execCommand("copy");
                done();
            } finally {
                document.body.removeChild(input);
            }
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(email).then(done, fallback);
        } else {
            fallback();
        }
    });

    function buildMessage() {
        var recipient = document.querySelector("input[name=mto]:checked").value;
        var name = byId("mName").value.trim();
        var company = byId("mCo").value.trim();
        var message = byId("mMsg").value.trim();
        var body = "Hello Jackson Thomas,\n\n" + message + "\n\nRegards,\n" + name + (company ? "\n" + company : "");
        byId("mGmail").href = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(recipient)
            + "&su=" + encodeURIComponent("Hello Jackson Thomas")
            + "&body=" + encodeURIComponent(body);
    }

    byId("mailOpen2").addEventListener("click", function (event) {
        event.preventDefault();
        buildMessage();
        dialog.showModal();
    });
    dialog.addEventListener("input", buildMessage);
    dialog.addEventListener("change", buildMessage);
    byId("mGmail").addEventListener("click", function (event) {
        buildMessage();
        if (!byId("mMsg").value.trim()) {
            event.preventDefault();
            byId("mMsg").focus();
            return;
        }
        setTimeout(function () {
            dialog.close();
        }, 300);
    });
    byId("mailClose").addEventListener("click", function () {
        dialog.close();
    });
    dialog.addEventListener("click", function (event) {
        if (event.target === dialog) {
            dialog.close();
        }
    });
    buildMessage();
})();
