// Use the original navigation so its links resolve on ScienceEduca.
if (window.self === window.top) {
  const navigation = document.createElement('script');
  navigation.src = 'https://aasensi8.github.io/Scienceduca/assets/sidebar.js?v=20261205-paint';
  document.head.append(navigation);
}
