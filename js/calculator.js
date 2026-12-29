/* AC capacity calculator (home page). Change the numbers here. */
(function () {
  "use strict";

  var BTU_PER_SQM = 1000;
  var TOP_FLOOR_EXTRA = 0.2;
  var GLASS_EXTRA = 0.2;
  var SUN_EXTRA = 0.15;
  /* Largest cooling load each capacity covers, smallest first. */
  var CAPACITIES = [
    { hp: 1.5, maxBtu: 12000 },
    { hp: 2.25, maxBtu: 18000 },
    { hp: 3, maxBtu: 24000 },
    { hp: 4, maxBtu: 30000 },
    { hp: 5, maxBtu: 36000 }
  ];
  var MIN_SIDE = 1;
  var MAX_SIDE = 100;
  var WHATSAPP = "https://wa.me/201211222290";

  var lengthEl = document.getElementById("calc-length");
  if (!lengthEl) return;
  var widthEl = document.getElementById("calc-width");
  var topEl = document.getElementById("calc-top");
  var glassEl = document.getElementById("calc-glass");
  var sunEl = document.getElementById("calc-sun");
  var valueEl = document.getElementById("calc-value");
  var detailEl = document.getElementById("calc-detail");
  var whatsappEl = document.getElementById("calc-whatsapp");
  var scaleEls = document.querySelectorAll("#calc-scale li");

  /* Accepts Arabic and Persian digits, and a comma as the decimal mark. */
  function parse(text) {
    var clean = text.trim()
      .replace(/[\u0660-\u0669]/g, function (d) { return d.charCodeAt(0) - 0x0660; })
      .replace(/[\u06F0-\u06F9]/g, function (d) { return d.charCodeAt(0) - 0x06F0; })
      .replace(/[\u066B\u060C,]/g, ".");
    return /^(\d+\.?\d*|\.\d+)$/.test(clean) ? parseFloat(clean) : NaN;
  }

  function capacityFor(btu) {
    for (var i = 0; i < CAPACITIES.length; i++) {
      if (btu <= CAPACITIES[i].maxBtu) return CAPACITIES[i].hp;
    }
    return null;
  }

  function isValid(side) { return side >= MIN_SIDE && side <= MAX_SIDE; }

  function render() {
    var i18n = window.TMS_I18N;
    var dict = i18n.DICT[i18n.getLang()] || i18n.DICT.ar;
    function t(key, values) {
      return dict["calc." + key].replace(/\{(\w+)\}/g, function (m, name) { return values[name]; });
    }
    function show(value, detail, hp, message) {
      valueEl.textContent = value;
      valueEl.classList.toggle("has-result", !!message);
      detailEl.textContent = detail;
      scaleEls.forEach(function (li) {
        li.classList.toggle("active", parseFloat(li.getAttribute("data-hp")) === hp);
      });
      whatsappEl.href = WHATSAPP + (message ? "?text=" + encodeURIComponent(message) : "");
    }

    if (!lengthEl.value.trim() || !widthEl.value.trim()) {
      show(t("empty"), "", null, "");
      return;
    }
    var length = parse(lengthEl.value);
    var width = parse(widthEl.value);
    if (!isValid(length) || !isValid(width)) {
      show(t("invalid"), t("invalidDetail"), null, "");
      return;
    }

    var area = length * width;
    var factor = 1 + (topEl.checked ? TOP_FLOOR_EXTRA : 0) + (glassEl.checked ? GLASS_EXTRA : 0) +
      (sunEl.checked ? SUN_EXTRA : 0);
    var btu = Math.round(area * BTU_PER_SQM * factor);
    var values = {
      area: Math.round(area * 10) / 10,
      extras: (topEl.checked ? t("msgTop") : "") + (glassEl.checked ? t("msgGlass") : "") +
        (sunEl.checked ? t("msgSun") : "")
    };

    var single = capacityFor(btu);
    values.hp = single || capacityFor(btu / 2);
    if (!values.hp) {
      show(t("large"), t("largeDetail", values), null, t("messageLarge", values));
      return;
    }
    values.result = t(single ? "one" : "two", values);
    show(values.result, t("area", values), values.hp, t("message", values));
  }

  [lengthEl, widthEl].forEach(function (el) { el.addEventListener("input", render); });
  [topEl, glassEl, sunEl].forEach(function (el) { el.addEventListener("change", render); });
  document.addEventListener("tms:langchange", render);
  render();
})();
