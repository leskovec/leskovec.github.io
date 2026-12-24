window.onGatsbyRouteUpdate = function() {
/**
 * Main JS file for theme behaviours
 */

// Responsive video embeds
var videoEmbeds = [
  'iframe[src*="youtube.com"]',
  'iframe[src*="vimeo.com"]'
];
reframe(videoEmbeds.join(','));

// Mobile menu
var menuToggle = document.getElementById('menu-toggle');
if (menuToggle) {
  menuToggle.setAttribute('aria-controls', 'main-navigation');
  menuToggle.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('menu--opened');
  menuToggle.onclick = function (e) {
    var opened = document.body.classList.toggle('menu--opened');
    menuToggle.setAttribute('aria-expanded', String(opened));
    e.preventDefault();
  };
}

// Header background image
var header = document.querySelector('#masthead');
if (header) {
  headerBg = document.querySelector('#header-bg');
  if (headerBg) {
    imagesLoaded(headerBg, { background: true }, function () {
      header.classList.add('bg--loaded');
    });
  } else {
    header.classList.add('bg--loaded');
  }
}

};
window.addEventListener('resize', function () {
  var menuToggle = document.getElementById('menu-toggle');
  if (menuToggle && menuToggle.offsetParent === null) {
    document.body.classList.remove('menu--opened');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
});
