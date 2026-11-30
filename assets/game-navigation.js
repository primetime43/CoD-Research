// Redirect old All Games bookmarks before Docsify renders the game wiki.
if (window.location.hash === '#/../' || window.location.hash === '#/..') {
  window.location.replace('../');
}
