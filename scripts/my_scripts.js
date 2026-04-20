$(function () {

    let headPos = 0;
    let eyesPos = 0;
    let nosePos = 0;
    let mouthPos = 0;

    const maxMove = -1100; // adjust if strips wider

    // LEFT CLICK = move RIGHT
    $("#head").click(function () {
        if (headPos > maxMove) {
            headPos -= 367;
            $(this).animate({ left: headPos + "px" }, 500);
        }
    });

    $("#eyes").click(function () {
        if (eyesPos > maxMove) {
            eyesPos -= 367;
            $(this).animate({ left: eyesPos + "px" }, 500);
        }
    });

    $("#nose").click(function () {
        if (nosePos > maxMove) {
            nosePos -= 367;
            $(this).animate({ left: nosePos + "px" }, 500);
        }
    });

    $("#mouth").click(function () {
        if (mouthPos > maxMove) {
            mouthPos -= 367;
            $(this).animate({ left: mouthPos + "px" }, 500);
        }
    });

    // RIGHT CLICK = move LEFT (required by assignment)
    $(".face").on("contextmenu", function (e) {
        e.preventDefault();

        if (this.id === "head" && headPos < 0) {
            headPos += 367;
            $(this).animate({ left: headPos + "px" }, 500);
        }

        if (this.id === "eyes" && eyesPos < 0) {
            eyesPos += 367;
            $(this).animate({ left: eyesPos + "px" }, 500);
        }

        if (this.id === "nose" && nosePos < 0) {
            nosePos += 367;
            $(this).animate({ left: nosePos + "px" }, 500);
        }

        if (this.id === "mouth" && mouthPos < 0) {
            mouthPos += 367;
            $(this).animate({ left: mouthPos + "px" }, 500);
        }

        return false;
    });

    // DOUBLE CLICK = LIGHTNING + THUNDER
    $("#frame").dblclick(function () {

        $("#thunderSound")[0].play();

        $("#lightning1").fadeIn(100).fadeOut(100);
        $("#lightning2").delay(150).fadeIn(100).fadeOut(100);
        $("#lightning3").delay(300).fadeIn(100).fadeOut(100);

    });

});