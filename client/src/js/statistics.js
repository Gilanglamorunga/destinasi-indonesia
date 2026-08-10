export function initStatistics() {

    const counters = document.querySelectorAll(".counter");

    if (!counters.length) return;

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const counter = entry.target;

            const target = Number(counter.dataset.target);

            const duration = 1800;

            const startTime = performance.now();

            function update(currentTime){

                const progress = Math.min(
                    (currentTime - startTime) / duration,
                    1
                );

                const value = Math.floor(target * progress);

                counter.textContent =
                    value.toLocaleString("id-ID");

                if(progress < 1){

                    requestAnimationFrame(update);

                }else{

                    counter.textContent =
                        target.toLocaleString("id-ID");

                }

            }

            requestAnimationFrame(update);

            observer.unobserve(counter);

        });

    },{
        threshold:0.4
    });

    counters.forEach(counter=>observer.observe(counter));

}