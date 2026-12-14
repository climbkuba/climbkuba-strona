// Opinie wideo. Pliki leżą w public/video/opinie/ (film .mp4 + miniatura .webp o tej samej nazwie).
// Jak dodać kolejną: skompresuj film (patrz PRZED-PUBLIKACJA.md / .enc), wrzuć oba pliki i dopisz wiersz poniżej.
// UWAGA: publikacja wymaga pisemnej zgody osoby z nagrania (lista w PRZED-PUBLIKACJA.md).
export interface VideoOpinionItem { file: string; time: string; w: number; h: number; name?: string }
export const videoOpinions: Record<'trening' | 'fizjo', VideoOpinionItem[]> = {
  trening: [
    { file: 'trening-1b', time: '1:04', w: 720, h: 1280, name: 'Christian Sorczyński-Gajer' }, // oryginał: OPINIE VIDEO/TRENING/Opinia Chris .MP4 (nowe audio, 14.12)
    { file: 'trening-2', time: '3:46', w: 540, h: 960, name: 'Basia Matyja' }, // oryginał: Captions_CFBE91.MP4
    { file: 'trening-3', time: '2:11', w: 720, h: 1280, name: 'Jan Chalota' }, // oryginał: OPINIE VIDEO/TRENING/Janek Trener.MP4
  ],
  fizjo: [
    { file: 'fizjo-1', time: '2:07', w: 540, h: 960, name: 'Jan Szczypiński' }, // oryginał: OPINIE FIZJO/Captions_D2DBD4.MP4 (Janek)
  ],
};
export const videoOpinionUi = { label: 'Opinia wideo', play: 'Odtwórz opinię wideo' };
