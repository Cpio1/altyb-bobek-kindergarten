/**
 * Дополнительные занятия (кружки). Пока данных нет — секция и пункт меню скрыты.
 * Когда появятся подтверждённые данные, добавьте объекты, например:
 *   { title: { ru: "Название", kz: "Атауы" }, text: { ru: "Описание", kz: "Сипаттамасы" } }
 */
export type ExtraClass = { title: { ru: string; kz: string }; text?: { ru: string; kz: string } };
export const extraClasses: ExtraClass[] = [];
