// Podstrona „Regulaminy i dokumenty” (/dokumenty/). Nazwy na liście i kolejność: od właściciela, 14.12.2026.
// PDF-y leżą w public/dokumenty/ (kopie z folderu DOKUMENTY PRAWNE CLIMKUBA/08_Do_publikacji_na_stronie).
// Polityka prywatności jest schowana za przełącznikiem w pliku dokumenty-flagi.mjs.
import { SHOW_PRIVACY_POLICY } from './dokumenty-flagi.mjs';

export { SHOW_PRIVACY_POLICY };
export const PRIVACY_PDF = '/dokumenty/Polityka_prywatnosci_climbkuba.pdf';

export interface DocItem { name: string; file: string; pages: number }
export interface DocSection { id: string; title: string; items: DocItem[] }

const f = (file: string) => `/dokumenty/${file}`;

const sections: DocSection[] = [
  {
    id: 'fizjoterapia', title: 'Fizjoterapia', items: [
      { name: 'Regulamin organizacyjny praktyki', file: f('02_Regulamin_Organizacyjny_Praktyki.pdf'), pages: 3 },
      { name: 'Regulamin świadczenia usług drogą elektroniczną', file: f('01_Regulamin_Swiadczenia_Uslug_Droga_Elektroniczna.pdf'), pages: 3 },
      { name: 'Informacja o przetwarzaniu danych osobowych (RODO)', file: f('06_Informacja_o_przetwarzaniu_danych_osobowych.pdf'), pages: 3 },
      { name: 'Informacja o prawach pacjenta', file: f('05_Informacja_o_prawach_pacjenta.pdf'), pages: 3 },
      { name: 'Pouczenie o odstąpieniu od umowy', file: f('03_Pouczenie_o_odstapieniu_od_umowy.pdf'), pages: 1 },
      { name: 'Formularz odstąpienia od umowy', file: f('04_Formularz_odstapienia_od_umowy.pdf'), pages: 1 },
      { name: 'Nagrywanie wywiadu i notatki z pomocą lokalnej AI – informacja dla pacjenta', file: f('07_Informacja_nagrywanie_wywiadu_lokalna_AI.pdf'), pages: 2 },
    ],
  },
  {
    id: 'uslugi-treningowe', title: 'Usługi treningowe', items: [
      { name: 'Regulamin usług treningowych i elektronicznych', file: f('08_Regulamin_uslug_treningowych_i_droga_elektroniczna.pdf'), pages: 6 },
      { name: 'Pouczenie i formularz odstąpienia – usługi treningowe', file: f('07_Pouczenie_i_formularz_odstapienia_uslugi_treningowe.pdf'), pages: 2 },
    ],
  },
];

if (SHOW_PRIVACY_POLICY) {
  sections.push({ id: 'polityka-prywatnosci', title: 'Polityka prywatności', items: [{ name: 'Polityka prywatności', file: PRIVACY_PDF, pages: 6 }] });
}

export const docs = {
  title: 'Regulaminy i dokumenty | ClimbKuba',
  description: 'Regulaminy, informacje dla pacjentów i formularze odstąpienia od umowy: fizjoterapia i usługi treningowe ClimbKuba.',
  h1: 'Regulaminy i dokumenty',
  sections,
};
