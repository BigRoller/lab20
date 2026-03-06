document.addEventListener("DOMContentLoaded", () => {

    const input = document.querySelector("#editInput");
    const deleteBtn = document.querySelector("#deleteBtn");

    if (input && deleteBtn) {

        input.addEventListener("input", () => {

            if (input.value.length > 0) {
                deleteBtn.disabled = true;
            } else {
                deleteBtn.disabled = false;
            }

        });

    }

});