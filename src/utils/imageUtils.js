/**
 * Costruisce l'URL dell'immagine del prodotto.
 * - Se cover_image è già un URL assoluto (http/https), lo usa direttamente.
 * - Altrimenti cerca in /images/ nella cartella public.
 * - Se è null/undefined restituisce il placeholder.
 */
export function getProductImageUrl(cover_image) {
  if (!cover_image) return "/images/placeholder_img.png";
  if (cover_image.startsWith("http://") || cover_image.startsWith("https://")) {
    return cover_image;
  }
  return `/images/${cover_image}`;
}
