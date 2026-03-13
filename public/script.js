document.addEventListener("DOMContentLoaded", () => {

    const input = document.querySelector("#editInput");
    const input2 = document.querySelector("#editInput2");
    const deleteBtn = document.querySelector("#deleteBtn");

    if (input && deleteBtn && input2) {

        input.addEventListener("input", () => {

            if (input.value.length > 0) {
                deleteBtn.disabled = true;
            } else {
                deleteBtn.disabled = false;
            }

        });

          input2.addEventListener("input", () => {

            if (input.value.length > 0) {
                deleteBtn.disabled = true;
            } else {
                deleteBtn.disabled = false;
            }

        });

    }

});