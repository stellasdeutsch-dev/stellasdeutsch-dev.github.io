/* Чтение русскими буквами. Турецкий читается по буквам, поэтому хватает правил, а исключения лежат в списке. */
(() => {
  const EX = { "lütfen": "лютфен", "kâğıt": "кяыт" };
  const L = { a: "а", b: "б", c: "дж", "ç": "ч", d: "д", e: "е", f: "ф", g: "г", "ğ": "", h: "х", "ı": "ы", i: "и", j: "ж", k: "к", l: "л", m: "м", n: "н", o: "о", "ö": "ё", p: "п", r: "р", s: "с", "ş": "ш", t: "т", u: "у", "ü": "ю", v: "в", y: "й", z: "з", "â": "я" };
  const Y = { a: "я", e: "е", o: "йо", u: "ю", "ü": "ю", "ö": "йё", i: "йи", "ı": "йы" };
  const V = "aeıioöuü";
  const word = (w0) => {
    const w = w0.replace(/İ/g, "i").replace(/I/g, "ı").toLowerCase();
    if (EX[w]) return EX[w];
    let o = "";
    for (let i = 0; i < w.length; i++) {
      const c = w[i], n = w[i + 1];
      if (c === "y" && n && Y[n]) { o += Y[n]; i++; }
      else if (c === "e" && (i === 0 || V.includes(w[i - 1]))) o += "э";
      else if (c === "ö" && i === 0) o += "ё";
      else o += c in L ? L[c] : c;
    }
    return o;
  };
  window.guideRead = (t) => "[" + t.replace(/<[^>]+>/g, "").replace(/[A-Za-zÇĞİÖŞÜçğıöşüâ]+/g, word).replace(/[.!]+$/, "").replace(/[.!]/g, ",").toLowerCase() + "]";
})();
