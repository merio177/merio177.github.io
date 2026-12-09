// glslCanvas setup
import GlslCanvas from 'glslCanvas';

// this bit is redundant, simply importing GlslCanvas seems to do this automatically
// window.addEventListener('load', () => {
//     const canvases = document.querySelectorAll('.glslCanvas');
//     canvases.forEach(canvas => {
//         const glslCanvas = new GlslCanvas(canvas);
//     });
// });

window.addEventListener('load', () => {
    setTimeout(() => {
        if (!window.glslCanvases) return;

        window.glslCanvases.forEach((sandbox) => {
            const canvas = sandbox.canvas;
            const rect = canvas.getBoundingClientRect();
            const dpr = window.devicePixelRatio || 1;

            // set the internal resolution
            canvas.width = Math.floor(rect.width * dpr);
            canvas.height = Math.floor(rect.height * dpr);

            // tell GlslCanvas to sync its state
            if (typeof sandbox.resize === 'function') {
                sandbox.resize();
            }

            // set u_random uniform — diff one per page load
            // setUniform does a direct GL upload, so the program must be
            // compiled first — listen for 'load' before setting u_random
            const random_uniform = Math.random() * 100.0;
            console.log(random_uniform);
            sandbox.on('load', () => {
                sandbox.setUniform('u_random', random_uniform);
            });
        });
    }, 0);
});



// side menu animation
const menu_icon = document.querySelector('.menu-icon');
const side_menu = document.querySelector('.side-menu');

if (menu_icon && side_menu) {
    menu_icon.addEventListener('click', () => {
        menu_icon.classList.toggle('move');
        side_menu.classList.toggle('open-menu');
    })
    
    window.addEventListener('scroll', () => {
        menu_icon.classList.remove('move');
        side_menu.classList.remove("open-menu");
    })
}

// Header Background change on scroll
const header = document.querySelector("header");

window.addEventListener('scroll', () => {
    header.classList.toggle('header-active', window.scrollY > 0)
})

// Arrow disappears on scroll
const arrow = document.querySelector('.home-arrow');

window.addEventListener('scroll', () => {
    arrow.classList.toggle('home-arrow-active', window.scrollY > 70)
})