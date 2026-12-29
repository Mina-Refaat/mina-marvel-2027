(function (root) {
  const normalize = s => String(s || "").toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/ڤ/g, "ف")
    .replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
    .trim();
  const lovesMarvel = s => { const n = normalize(s); return n.includes("مارفل") || n.includes("marvel"); };
  const api = { normalize, lovesMarvel };
  if (typeof module !== "undefined") module.exports = api; else root.TextUtil = api;
})(this);
