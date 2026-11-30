// Cherry "Pay over time" floating button (generated in Cherry's script
// generator for slug jazz-medical-aesthetics). Loaded on every page except
// /payment-plans/, which carries Cherry's full-page widget instead.
(function () {
  if (/^\/payment-plans\/?$/.test(window.location.pathname)) return;
  var slot = document.createElement('div');
  slot.id = 'floatingEstimator';
  document.body.appendChild(slot);
  (function (w, d, s, o, f, js, fjs) {
    w[o] = w[o] || function () { (w[o].q = w[o].q || []).push(arguments); };
    (js = d.createElement(s)), (fjs = d.getElementsByTagName(s)[0]);
    js.id = o; js.src = f; js.async = 1;
    fjs.parentNode.insertBefore(js, fjs);
  })(window, document, 'script', '_hw', 'https://files.withcherry.com/widgets/widget.js');
  window._hw('init', {
    debug: false,
    variables: {
      slug: 'jazz-medical-aesthetics',
      name: 'Jazz Medical Aesthetics',
      images: [26],
      customLogo: '',
      defaultPurchaseAmount: 750,
      customImage: '',
      imageCategory: 'medspa',
      language: 'en'
    },
    styles: {
      primaryColor: '#7d5c45',
      secondaryColor: '#7d5c4510',
      fontFamily: 'Jost',
      headerFontFamily: 'Jost',
      floatingEstimator: {
        position: 'bottom-right',
        offset: { x: '0px', y: '0px' },
        zIndex: 9999,
        ctaFontFamily: 'Jost',
        bodyFontFamily: 'Jost',
        ctaColor: '#7d5c45',
        ctaTextColor: '#FFFFFF'
      }
    }
  }, ['floatingEstimator']);
})();
