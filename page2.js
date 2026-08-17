function checkAnswers() {

    let q1 = document.querySelector('input[name="Q1"]:checked');
    let q2 = document.querySelector('input[name="Q2"]:checked');
    let q3 = document.querySelector('input[name="Q3"]:checked');

    // لو في سؤال فاضي
    if (!q1 || !q2 || !q3) {
        document.getElementById("emptyPopup").style.display = "flex";
        return;
    }

    // الإجابات الصح
    let correct =
        q1.value === "أنا" &&
        q2.value === "ارتاحي وأنا هجيب لنا أكل من برا" &&
        q3.value === "خليها معاكي عادي";

    if (correct) {

        // كل الإجابات صح
        window.location.href = "page3.html";

    } else {

        // فيه إجابة غلط
        document.getElementById("wrongPopup").style.display = "flex";
    }
}


// قفل Popup الإجابة الغلط
function closePopup() {
    document.getElementById("wrongPopup").style.display = "none";
}


// قفل Popup السؤال الفاضي
function closeEmptyPopup() {
    document.getElementById("emptyPopup").style.display = "none";
}