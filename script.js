/*jslint browser */

(function () {
    "use strict";

    const FORM_URL = "https://formcarry.com/s/YOUR_ID";
    const burger = document.querySelector(".burger");
    const menu = document.querySelector(".menu");
    const form = document.querySelector("#form");
    const status = document.querySelector("#status");
    const slides = document.querySelectorAll(".slide");
    let current = 0;

    function toggle(button, element) {
        const open = element.classList.toggle("open");
        button.setAttribute("aria-expanded", String(open));
    }

    burger.addEventListener("click", function () {
        toggle(burger, menu);
    });
    document.querySelectorAll(".drop > button").forEach(function (button) {
        button.addEventListener("click", function () {
            toggle(button, button.parentElement);
        });
    });
    menu.addEventListener("click", function (event) {
        if (event.target.closest("a")) {
            menu.classList.remove("open");
            burger.setAttribute("aria-expanded", "false");
        }
    });

    document.querySelectorAll("[data-step]").forEach(function (button) {
        button.addEventListener("click", function () {
            const step = Number(button.dataset.step);
            slides[current].hidden = true;
            current = (current + step + slides.length) % slides.length;
            slides[current].hidden = false;
            document.querySelector("#count").textContent = (
                "0" + (current + 1) + " / 0" + slides.length
            );
        });
    });

    form.addEventListener("submit", function (event) {
        const submit = form.querySelector("[type=submit]");

        event.preventDefault();
        submit.disabled = true;
        status.textContent = "Отправляем…";
        fetch(FORM_URL, {
            body: new FormData(form),
            headers: {Accept: "application/json"},
            method: "POST"
        }).then(function (response) {
            if (!response.ok) {
                throw new Error(String(response.status));
            }
            form.reset();
            status.textContent = "Спасибо! Заявка отправлена.";
        }).catch(function () {
            status.textContent = "Не удалось отправить. Попробуйте ещё раз.";
        }).finally(function () {
            submit.disabled = false;
        });
    });
}());
