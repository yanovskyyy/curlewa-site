/* CURLEWA — site content. Edit prices, texts and photos here. */
window.SITE = {
  brand: 'CURLEWA',
  instagram: 'https://www.instagram.com/slanaline/',
  phone: '',                         // e.g. '+353 85 123 4567'. Empty = the phone line is not shown on the Contact page
  email: 'curlewa.ie@gmail.com',
  place: {
    name: 'The Milk Market',
    address: ['Cornmarket Row, Irishtown', 'Limerick, Ireland'],
    hours: [['Sunday', '10:00 – 14:00'], ['Monday', '10:00 – 14:00'], ['Tuesday – Saturday', 'Closed']],   // as on the Google Maps listing
    link: 'https://maps.app.goo.gl/JiJqNqapsr9JQm4AA',
    directions: 'https://www.google.com/maps/dir/?api=1&destination=CURLEWA%20Millinery%20headwear%20service%2C%20The%20Milk%20Market%2C%20Limerick',
    map: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2400!2d-8.6222613!3d52.6636028!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x485b5d000918dfef%3A0xe2b5813e371ee11d!2sCURLEWA%20Millinery%20headwear%20service!5e0!3m2!1sen!2sie!4v1798631726000!5m2!1sen!2sie',
    street: 'https://www.google.com/maps/embed?pb=!4v1798631726000!6m8!1m7!1se-pL7OaG8UjokYJgkC-Ezg!2m2!1d52.6635123!2d-8.622481!3f92!4f3!5f0.7820865974627469'
  },
  formEndpoint: '',                  // e.g. a Formspree URL. Empty = orders/messages are prepared for email / Instagram instead of being sent
  delivery: 'Ireland standard delivery · 2-5 working days'
};

(function () {
  var HAT_CHART = [['S', '56', '22″'], ['M', '58', '23″'], ['L', '60', '24″'], ['XL', '62', '25″'], ['XXL', '—', '—']];
  var NEWSBOY_CHART = [['S', '55', '22″'], ['M', '57', '23″'], ['L', '59', '24″'], ['XL', '61', '25″'], ['XXL', '—', '—']];
  var ALL = ['S', 'M', 'L', 'XL', 'XXL'];
  function hat(o) {
    o.kind = 'hat'; o.chart = o.chart || HAT_CHART; o.sizes = o.sizes || ALL;
    o.details = o.details || {};
    return o;
  }
  var P = [
    // ---------- Men's hats ----------
    hat({ id: 'classic-paddy-cap', type: 'Flat caps', name: 'Classic Paddy Cap', price: 49, col: 'men', cat: 'Hats', card: 'men1.jpg',
      sub: 'The Irish classic, made by hand', desc: ["The cap your grandfather would recognise, and still the best-dressed one in the room. A classic paddy shape in pure wool, in a solid colour or a combination of fabrics, with a soft cotton lining that sits comfortably all day."],
      colors: [{ sw: 'sw-paddy-1.png', name: 'Green tweed', imgs: ['paddy-g1.jpg', 'paddy-g2.jpg', 'paddy-g3.jpg', 'paddy-g4.jpg'] },
               { sw: 'sw-paddy-2.png', name: 'Houndstooth', imgs: ['paddy-h1.jpg', 'paddy-h2.jpg', 'paddy-h3.jpg', 'paddy-h4.jpg'] }],
      lifestyle: 'lifestyle-men.jpg',
      details: { Name: 'Classic paddy cap', Fabric: 'Combined or solid-coloured', Outer: '100% wool', Lining: '98% cotton, 2% elastin', Sizes: 'S–XXL available' } }),
    hat({ id: 'newsboy-cap', type: 'Newsboy & bakerboy caps', name: 'News boy Cap', title: 'Newsboy cap', price: 49, col: 'men', cat: 'Hats', card: 'men2.jpg',
      sub: 'A fuller cut with real presence', desc: ["A fuller, rounder cap with real presence. Hand crafted in Irish tweed with a soft cotton lining, it shows the classic Irish headwear style at its best, and it suits women just as well as men."], imgs: ['newsboy-1.jpg', 'newsboy-2.jpg', 'newsboy-3.jpg'],
      chart: NEWSBOY_CHART, lifestyle: 'lifestyle-men.jpg',
      details: { Name: 'News Boy Hat', Fabric: 'Combined or solid-coloured', Outer: '100% wool', Lining: '98% cotton, 2% elastin', Sizes: 'S–XXL available' } }),
    hat({ id: 'fisherman-hat', type: 'Fisherman hats', name: 'Fisherman hat', price: 49, col: 'men', cat: 'Hats', card: 'men3.jpg',
      sub: 'For field, shore and town', desc: ["An easy, unstructured wool hat for the days spent outdoors: a forest walk, the shoreline, a wet Saturday in town. In a solid colour or combined fabrics, it is the one that lives by the door."],
      colors: [{ sw: 'sw-fisher-1.png', name: 'Green', imgs: ['fisher-1.jpg'] }, { sw: 'sw-fisher-2.png', name: 'Orange', imgs: ['fisher-2.jpg'] }],
      lifestyle: 'lifestyle-men.jpg',
      details: { Name: 'Classic Fisherman Hat', Fabric: 'Combined or solid-coloured', Outer: '100% wool', Lining: '98% cotton, 2% elastin', Sizes: 'S–XXL available' } }),
    hat({ id: 'shelby-cap', type: 'Newsboy & bakerboy caps', name: 'Shelby cap', price: null, col: 'men', cat: 'Hats', card: 'men4.jpg',
      sub: 'A cap with screen presence', desc: ["The sharp, confident cut made famous on screen. Worn low over the brow, it turns a good coat into an outfit. Made by hand, one at a time."], imgs: ['men4.jpg'],
      sizes: ['S', 'M', 'L', 'XL'], lifestyle: 'lifestyle-men.jpg',
      details: { Name: 'Shelby cap', Sizes: 'On request' } }),
    hat({ id: 'patchwork-cap', type: 'Flat caps', name: 'Patchwork cap', price: 49, col: 'men', cat: 'Hats', card: 'men5.jpg',
      sub: 'One of a kind, every time', desc: ["Panels of different tweeds, pieced together by hand in a traditional Irish technique. No two caps come out the same, so yours will be the only one like it."],
      colors: [{ sw: 'sw-patch-1.png', name: 'Blue patchwork', imgs: ['patch-a1.jpg', 'patch-a2.jpg', 'patch-a3.jpg'] },
               { sw: 'sw-patch-2.png', name: 'Dark patchwork', imgs: ['patch-b1.jpg', 'patch-b2.jpg', 'patch-b3.jpg', 'patch-b4.jpg'] }],
      lifestyle: 'lifestyle-men.jpg',
      details: { Name: 'Classic paddy cap', Fabric: 'Combined or solid-coloured', Outer: '100% wool', Lining: '98% cotton, 2% elastin', Sizes: 'S–XXL available' } }),

    // ---------- Women's hats ----------
    hat({ id: 'wool-panama-hat', type: 'Hats', name: 'Wool panama-hat', price: null, col: 'women', cat: 'Hats', card: 'women1.jpg', imgs: ['women1.jpg'],
      sub: 'Soft wool, effortless shape', desc: ["A soft wool take on the panama. Polished enough for an occasion, relaxed enough for every day. The hat you reach for without thinking."], sizes: ['S', 'M', 'L'],
      details: { Name: 'Wool panama-hat', Outer: '100% wool', Sizes: 'On request' } }),
    hat({ id: 'ladies-captain-top-hat', type: 'Caps', name: 'Ladies Captain Top-hat', price: null, col: 'women', cat: 'Hats', card: 'women2.jpg', imgs: ['women2.jpg'],
      sub: 'Smart, with a nautical line', desc: ["A structured captain's shape that pulls a whole outfit together. Pure wool with a soft cotton lining: smart on a cold morning, striking with a long coat."], sizes: ['S', 'M', 'L'],
      details: { Name: 'Ladies Captain Top-hat', Outer: '100% wool', Lining: '98% cotton, 2% elastin', Sizes: 'S–L available' } }),
    hat({ id: 'sherlock-ladies-hat', type: 'Caps', name: 'Sherlock ladie’s hat', price: null, col: 'women', cat: 'Hats', card: 'women3.jpg', imgs: ['women3.jpg'],
      sub: 'A classic with a wink', desc: ["The detective's cap, reworked for women. A classic country shape with a sense of humour, for those who like their style to start a conversation."], sizes: ['S', 'M', 'L'],
      details: { Name: 'Sherlock ladie’s hat', Sizes: 'On request' } }),
    hat({ id: 'baker-girl-hat', type: 'Newsboy & bakerboy caps', name: 'Baker Girl hat', price: 80, col: 'women', cat: 'Hats', card: 'women4.jpg', imgs: ['women4.jpg'],
      sub: 'Eight panels, plenty of charm', desc: ["The baker boy, made for her. Eight panels in pure wool give it a soft, full shape that flatters. Easy with denim, lovely with a winter coat."], sizes: ['M', 'L'],
      details: { Name: 'Baker Girl hat', Outer: '100% wool', Lining: '98% cotton, 2% elastin', Sizes: 'M–L available' } }),
    hat({ id: 'animal-look-hat', type: 'Animal collection', name: 'Animal look hat', price: null, col: 'women', cat: 'Hats', card: 'women5.jpg', imgs: ['women5.jpg'], isNew: true,
      sub: 'Playful, warm, unmistakable', desc: ["A full head-cover hat with cat ears and a bow, from our Animal collection. Warm wool, a soft lining, and a smile from everyone you pass."], sizes: ['M', 'L'],
      details: { Name: 'Animal look hat', Outer: '100% wool', Lining: '98% cotton, 2% elastin', Sizes: 'M–L available' } }),
    hat({ id: 'tweed-head-band', type: 'Headbands', name: 'Tweed head band', price: null, col: 'women', cat: 'Hats', card: 'women6.jpg', imgs: ['women6.jpg'], isNew: true,
      sub: 'Embroidered by hand', desc: ["A tweed headband finished with hand embroidery. A small piece that does a lot: warmth for your ears and a quiet touch of colour. Several colours available."], sizes: ['M', 'L'],
      details: { Name: 'Tweed head band', Fabric: 'Tweed with handmade embroidery', Sizes: 'M–L available' } }),
    hat({ id: 'pillow-box-hat', type: 'Hats', name: 'Pillow box hat', price: null, col: 'women', cat: 'Hats', card: 'women7.jpg', imgs: ['women7.jpg'], isNew: true,
      sub: 'Elegance, the old-fashioned way', desc: ["The pillbox: neat, composed and never out of place. A small hat with real poise, made by hand for occasions, and for the days you decide are occasions."], sizes: ['S', 'M', 'L'],
      details: { Name: 'Pillow box hat', Sizes: 'On request' } }),
    hat({ id: 'ladies-pilot-hat', type: 'Hats', name: 'Ladies Pilot-hat', price: 90, col: 'women', cat: 'Hats', card: 'women8.jpg', imgs: ['women8.jpg'], isNew: true,
      sub: 'An exclusive, in soft wool', desc: ["An exclusive piece in pure wool with a smooth viscose lining. Close-fitting, warm and quietly glamorous."], sizes: ['S', 'M'],
      details: { Name: 'Ladies Pilot-hat', Outer: '100% wool', Lining: '98% viscose, 2% elastin', Sizes: 'S–M available' } }),

    // ---------- Accessories ----------
    { id: 'crafted-tweed-purse', type: 'Purses & clutches', kind: 'acc', name: 'Crafted tweed purse', price: 40, col: 'accessories', card: 'acc1.jpg', imgs: ['dp40-1.jpg', 'dp40-2.jpg'],
      sub: 'Tweed, with a golden clasp', desc: ["A tweed purse, crafted by hand. The golden look frame carries an Irish cross badge on a short chain.", "A small pocket inside keeps coins and cards."], dim: '15 x 10 x 5 cm',
      details: { Name: 'Crafted tweed purse', Material: '100% wool', Lining: '100% cotton' } },
    { id: 'shopper-bag', type: 'Bags', kind: 'acc', name: 'Shopper bag', price: 85, col: 'accessories', card: 'acc2.jpg', imgs: ['bag-1.jpg'],
      sub: 'Extra large, for shopping and travel', desc: ["An extra large size bag.", "It suits shopping and travel as well."], dim: null,
      details: { Name: 'Shopper bag', Type: 'Extra large size bag' } },
    { id: 'custom-brown-velvet-bag', type: 'Custom bags', kind: 'acc', name: 'Custom brown velvet bag', price: 90, col: 'accessories', card: 'acc3.jpg', imgs: ['tpurse-1.jpg', 'tpurse-2.jpg'],
      sub: 'Custom bags', desc: ["Custom bags are a sustainable way to make textile bags. They combine different types of fabrics: tweed, denim, velvet and vintage fabrics, with a hand made print.", "Each bag is unique and comfy."], dim: '32 x 28 cm',
      details: { Name: 'Custom brown velvet bag', Type: 'Shoulder strap bag' } },
    { id: 'patchwork-clutch', type: 'Purses & clutches', kind: 'acc', name: 'Patchwork clutch', price: 250, col: 'accessories', card: 'acc4.jpg',
      imgs: ['dp250-1.jpg', 'dp250-2.jpg', 'dp250-3.jpg', 'dp250-4.jpg'],
      sub: 'One of a kind, in pure wool', desc: ["A patchwork clutch in pure wool. Uniquely crafted, and the kind of piece people ask you about."], dim: '36 x 23 x 15 cm',
      details: { Name: 'Patchwork clutch', Material: '100% wool', Technique: 'Patchwork' } },
    { id: 'tweed-brooch', type: 'Brooches', kind: 'acc', name: 'Tweed Brooch', price: null, col: 'accessories', card: 'acc5.jpg', imgs: ['acc5.jpg'],
      sub: 'A small touch of tweed', desc: ["A handmade tweed brooch. Pin it to a lapel, a scarf or a hat: a small detail that finishes the look."], dim: null, details: { Name: 'Tweed Brooch' } }
  ];
  window.PRODUCTS = P;

  /* Filter menu: the order of product types, and types that are planned but have no products yet (shown as "soon"). */
  window.TYPES = {
    order: ['Flat caps', 'Newsboy & bakerboy caps', 'Caps', 'Fisherman hats', 'Hats', 'Animal collection', 'Headbands', 'Sauna hats', 'Smoking hats', 'Bags', 'Custom bags', 'Purses & clutches', 'Brooches'],
    soon: { 'men/Hats': ['Sauna hats', 'Smoking hats'], 'women/Hats': ['Sauna hats'] }
  };

  window.COLLECTIONS = {
    women: { title: 'Women’s collection', crumb: 'Women’s collection', photo: 'ed-women.jpg', cats: ['Hats', 'Bags', 'Purses', 'Coolers', 'Shoppers bags', 'Knitting sets'],
      text: "Hats with character, for women who dress to please themselves. Cut and stitched by hand in Irish tweed." },
    men: { title: 'Men’s collection', crumb: 'Men’s collection', photo: 'ed-men.jpg', cats: ['Hats', 'Bags', 'Scarfs', 'Sets'],
      text: "Caps the way they used to be made: Irish tweed, cut and stitched by hand, and built to be worn for years." },
    'new-arrivals': { title: 'New arrivals', crumb: 'New arrivals', photo: 'coming-soon.jpg', overlay: 'COMING SOON', cats: null,
      text: "Fresh from the workbench. The newest pieces from Svitlana's studio, each one made by hand." },
    accessories: { title: 'Accessories', crumb: 'Accessories', photo: 'ed-acc.jpg', cats: null,
      text: "Bags, purses and small pieces in tweed. Each one is made by hand, and no two are quite alike." }
  };
})();
