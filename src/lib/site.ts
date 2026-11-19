/** Подтверждённые данные детского сада. Не добавляйте сюда неподтверждённые факты. */
export const site = {
  phone: "+7 701 487 45 08",
  phoneHref: "tel:+77014874508",
  /**
   * WhatsApp-кнопка. Номер предоставлен как контактный; если он НЕ используется в WhatsApp —
   * поставьте false, и кнопка исчезнет со всего сайта.
   */
  whatsapp: true,
  whatsappHref: "https://wa.me/77014874508",
  hours: "07:30–18:00",
  instagram: "https://www.instagram.com/reel/C9WV3qPKClv/",
  groups: 6,
  age: "3–5",
  meals: 4,
  languages: { ru: 5, kz: 1 },
  /**
   * ID карточки организации в 2GIS (из ссылки вида 2gis.kz/almaty/firm/<ID>).
   * Пока карточка не подтверждена — кнопка открывает поиск 2GIS по точному адресу.
   */
  twoGisFirmId: "" as string,
} as const;

const ADDRESS_QUERY = "Карасай, улица Жибек Жолы, 4";

export function twoGisUrl() {
  if (site.twoGisFirmId) return `https://2gis.kz/almaty/firm/${site.twoGisFirmId}`;
  return `https://2gis.kz/almaty/search/${encodeURIComponent(ADDRESS_QUERY)}`;
}
