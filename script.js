let title;
const backgroundMusic = document.getElementById("backgroundMusic");

window.addEventListener('DOMContentLoaded', () => {
    gsap.registerPlugin(SplitText)
    title = new SplitText('h1', {type: "chars"});

    const password = prompt("To: My love");
    if (password === "password") {
        init()
    } else {
        deny();
    }
})

function init() {
    backgroundMusic.play();

    gsap.fromTo(title.chars, {
        opacity: 0,
        y: 50,
    }, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "back.out(1.7)",
        stagger: 0.05,
    });


    // track mouse movement and draw a snowflake trail
    window.addEventListener('mousemove', (e) => {
        drawSnowflake(e.pageX, e.pageY);
    });
}

function deny() {
    alert("Not for you!");
}

function drawSnowflake(x, y) {
    const snowflake = document.createElement('img');
    snowflake.src = 'images/snowflake.png';
    snowflake.classList.add('snowflake');
    const size = getRandomInt(10, 100);
    snowflake.style.width = size + 'px';
    snowflake.style.height = size + 'px';
    snowflake.style.left = x + 'px';
    snowflake.style.top = y + 'px';
    snowflake.style.opacity = '0';

    document.body.appendChild(snowflake);


    gsap.to(snowflake, {
        duration: 0.7,
        rotation: getRandomInt(-360, 360),
        opacity: 1,
        scale: 0.9,
        ease: "power1.out",
        onComplete() {
            gsap.to(snowflake, {
                // delay: 0.5,
                duration: 0.7,
                opacity: 0.01,
                scale: 5,
                ease: "power1.in",
                onComplete() {
                    // snowflake.remove();

                }
            })
        }
    });
}

function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min)) + min;
}