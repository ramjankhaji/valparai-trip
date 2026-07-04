/* =====================================================
   Valparai Adventure 2026
   Premium Travel Website
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ===============================
       Smooth Scroll
    =============================== */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function (e) {

            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {

                target.scrollIntoView({
                    behavior: "smooth"
                });

            }

        });

    });


    /* ===============================
       Navbar Shadow
    =============================== */

    const header = document.querySelector("header");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 80) {

            header.style.background = "rgba(15,23,42,.95)";
            header.style.boxShadow = "0 10px 30px rgba(0,0,0,.2)";

        }
        else {

            header.style.background = "rgba(15,23,42,.85)";
            header.style.boxShadow = "none";

        }

    });


    /* ===============================
       Scroll Animation
    =============================== */

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    }, {

        threshold: 0.2

    });

    document.querySelectorAll(".timeline-item,.place-card,.food-card,.highlight,.card")
        .forEach(item => {

            item.style.opacity = "0";
            item.style.transform = "translateY(50px)";
            item.style.transition = "all .8s";

            observer.observe(item);

        });



    /* ===============================
       Trip Countdown
    =============================== */

    const tripDate = new Date("July 10, 2026 04:30:00").getTime();

    const countdown = document.createElement("div");

    countdown.id = "countdown";

    countdown.style.position = "fixed";
    countdown.style.top = "90px";
    countdown.style.right = "20px";
    countdown.style.background = "#2E8B57";
    countdown.style.color = "#fff";
    countdown.style.padding = "15px";
    countdown.style.borderRadius = "12px";
    countdown.style.zIndex = "999";

    document.body.appendChild(countdown);

    setInterval(() => {

        const now = new Date().getTime();

        const diff = tripDate - now;

        if (diff < 0) {

            countdown.innerHTML = "🚗 Trip Started!";
            return;

        }

        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const m = Math.floor((diff / (1000 * 60)) % 60);

        countdown.innerHTML =
            `<strong>Trip Countdown</strong><br>${d} Days ${h} Hrs ${m} Min`;

    }, 1000);



    /* ===============================
       Dark Mode
    =============================== */

    const darkBtn = document.createElement("button");

    darkBtn.innerHTML = "🌙";

    darkBtn.style.position = "fixed";
    darkBtn.style.bottom = "100px";
    darkBtn.style.right = "20px";
    darkBtn.style.width = "55px";
    darkBtn.style.height = "55px";
    darkBtn.style.borderRadius = "50%";
    darkBtn.style.border = "none";
    darkBtn.style.cursor = "pointer";
    darkBtn.style.fontSize = "22px";
    darkBtn.style.background = "#FFD54F";
    darkBtn.style.zIndex = "999";

    document.body.appendChild(darkBtn);

    darkBtn.onclick = () => {

        document.body.classList.toggle("dark");

    };


    /* ===============================
       Back To Top
    =============================== */

    const topBtn = document.createElement("button");

    topBtn.innerHTML = "⬆";

    topBtn.style.position = "fixed";
    topBtn.style.bottom = "30px";
    topBtn.style.right = "20px";
    topBtn.style.width = "55px";
    topBtn.style.height = "55px";
    topBtn.style.border = "none";
    topBtn.style.borderRadius = "50%";
    topBtn.style.background = "#2E8B57";
    topBtn.style.color = "#fff";
    topBtn.style.cursor = "pointer";
    topBtn.style.display = "none";
    topBtn.style.zIndex = "999";

    document.body.appendChild(topBtn);

    window.addEventListener("scroll", () => {

        if (window.scrollY > 300)
            topBtn.style.display = "block";
        else
            topBtn.style.display = "none";

    });

    topBtn.onclick = () => {

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    };


    /* ===============================
       WhatsApp Share
    =============================== */

    const shareBtn = document.createElement("button");

    shareBtn.innerHTML = "📤";

    shareBtn.title = "Share";

    shareBtn.style.position = "fixed";
    shareBtn.style.bottom = "170px";
    shareBtn.style.right = "20px";
    shareBtn.style.width = "55px";
    shareBtn.style.height = "55px";
    shareBtn.style.borderRadius = "50%";
    shareBtn.style.border = "none";
    shareBtn.style.cursor = "pointer";
    shareBtn.style.background = "#25D366";
    shareBtn.style.color = "#fff";
    shareBtn.style.fontSize = "22px";
    shareBtn.style.zIndex = "999";

    document.body.appendChild(shareBtn);

    shareBtn.onclick = () => {

        const text =
            "🏔️ Our Valparai Road Trip Itinerary 🚗\n\n" +
            window.location.href;

        window.open(
            `https://wa.me/?text=${encodeURIComponent(text)}`,
            "_blank"
        );

    };


    /* ===============================
       Packing Checklist Save
    =============================== */

    const checks = document.querySelectorAll(
        ".checklist input[type='checkbox']"
    );

    checks.forEach((box, index) => {

        const saved = localStorage.getItem("check" + index);

        if (saved === "true")
            box.checked = true;

        box.addEventListener("change", () => {

            localStorage.setItem(
                "check" + index,
                box.checked
            );

        });

    });


    /* ===============================
       Welcome Message
    =============================== */

    setTimeout(() => {

        alert(
            "🏔️ Welcome to the Valparai Adventure Website!\n\nHave a safe and memorable trip with your friends. 🚗"
        );

    }, 800);

});