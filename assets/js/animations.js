// Simple initializer to add an 'animate' class on DOMContentLoaded
// which triggers the CSS reveal animations in assets/css/animations.css

document.addEventListener('DOMContentLoaded', function () {
  // run on next frame to ensure CSS has applied initial styles
  requestAnimationFrame(function () {
    document.body.classList.add('animate');
  });

  // Keep the `.animate` class so the final visible state remains.
  // If you prefer to remove it after the animation, we can add a separate
  // `animated` class instead or persist a flag in sessionStorage.
});
