function showAjax(formid, webpage, resultDiv, fn = function() {}) {
    var makeid = function(length = 8) {
        var result = '';
        var characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        var charactersLength = characters.length;
        for (var i = 0; i < length; i++) {
            result += characters.charAt(Math.floor(Math.random() *
                charactersLength));
        }
        return result;
    };
    var fnPostSuccess = function(data) {
        $('#' + resultDiv).html('');
        $('#' + resultDiv).html(data);
        fn();
        $('#' + resultDiv).find("[onchange]").each(function() {
            var fnChange = eval("(() => {" + $(this).attr('onchange') + "})");
            $(this).removeAttr("onchange");
            $(this).on("change", function() { fnChange() });
        });
        $('#' + resultDiv).find("[onclick]").each(function() {
            var fnClick = eval("(() => {" + $(this).attr('onclick') + "})");
            $(this).removeAttr("onclick");
            $(this).on("click", function() { fnClick() });
        });
        $('#' + resultDiv).find("img").each(function() {
            var src = $(this).attr("src");
            if (src.indexOf("assets/images/logo.png") > -1) {
                if (getItem("institution_logo") != "") {
                    $(this).attr("src", getItem("institution_logo"));
                    $(this).css("height", "80px");
                }
            }
        });
    };
    var fnPostFail = function(data, txtstatus, errorthrown) {
        $('#' + resultDiv).html('');
        console.log("data", data);
        console.log("txtstatus", txtstatus);
        console.log("page", webpage);
        console.log("error", errorthrown);
        $('#' + resultDiv).html(JSON.stringify(data) + ' ' + txtstatus + ' ' + webpage + ' ' + errorthrown);
    };
    $('#' + resultDiv).empty();

    if (webpage == null || resultDiv == '') {
        alert('invalid parameters');
    } else {
        if (formid == null || formid == '') {
            if (window.location.protocol == "file:" && iOSversion() != "none") {
                var filePath = window.location.href.substr(0, window.location.href.indexOf(".html") + 5);
                filePath = filePath.substr(0, filePath.lastIndexOf("/") + 1)
                dopost({
                    "type": "POST",
                    "url": api_link + "/getlocalfile.php",
                    "data": {
                        "location": filePath,
                        "page": webpage
                    },
                    "success": fnPostSuccess,
                    "error": fnPostFail
                });
            } else
                $.get(webpage, fnPostSuccess).fail(fnPostFail);

        } else {
            if (window.location.protocol == "file:" && iOSversion() != "none") {
                var filePath = window.location.href.substr(0, window.location.href.indexOf(".html") + 5);
                filePath = filePath.substr(0, filePath.lastIndexOf("/") + 1)
                dopost({
                    "type": "POST",
                    "url": api_link + "/getlocalfile.php",
                    "data": {
                        "location": filePath,
                        "page": webpage
                    },
                    "success": fnPostSuccess,
                    "error": fnPostFail
                });
            } else
                $.post(webpage, $("#" + formid).serialize(), fnPostSuccess).fail(fnPostFail);
        }

    }
}