// Polska typografia: jednoliterowe słowa (i, w, z, a, o, u) nie zostają na końcu linii,
// bo po nich wstawiamy twardą spację (przechodzą do następnej linii razem ze słowem po nich).
export const sierotki = (text: string) => text.replace(/(^|[\s(„])([aiouwzAIOUWZ])\s+/g, '$1$2\u00a0');
