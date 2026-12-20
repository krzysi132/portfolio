
console.log("skrypt działa");
const ciekawostki = [
  "Pierwszą stronę internetową uruchomiono w 1991 roku i opisywała samą technologię WWW.",
  "JavaScript został napisany przez Brendana Eicha w ciągu kilkunastu dni w 1995 roku.",
  "Pierwszy „bug” komputerowy to prawdziwa ćma, znaleziona w przekaźniku komputera Harvard Mark II.",
  "HTML nie jest językiem programowania, tylko językiem znaczników.",
  "Pierwszą osobą uznawaną za programistkę była Ada Lovelace, żyjąca w XIX wieku."
];

const tekst = document.querySelector("#ciekawostka");
const przycisk = document.querySelector("#przycisk-ciekawostka");

let ostatni = -1;

przycisk.addEventListener("click", () => {
  let indeks;
  do {
    indeks = Math.floor(Math.random() * ciekawostki.length);
  } while (indeks === ostatni);

  ostatni = indeks;
  tekst.textContent = ciekawostki[indeks];
  przycisk.textContent = "Pokaż kolejną";
});