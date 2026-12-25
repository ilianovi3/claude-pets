import type { Kind, PetName } from '../pets'

/** The first word of each list is the one shown; any of them works after `/pet`. */
export const NAMES: Record<PetName | 'off', readonly [string, ...string[]]> = {
  red: ['Рыжая шиба', 'шиба', 'рыжая', 'рыжий', 'shiba', 'red'],
  black: ['Чёрная шиба', 'черная шиба', 'чёрная', 'черная', 'чёрный', 'черный', 'black'],
  dalmatian: ['Далматинец', 'dalmatian'],
  maineCoon: ['Мейн-кун', 'мейн кун', 'мейнкун', 'maine coon'],
  ragdoll: ['Рэгдолл', 'регдолл', 'рэгдол', 'ragdoll'],
  persian: ['Персидский кот', 'перс', 'персидский', 'persian'],
  rabbit: ['Кролик', 'rabbit'],
  patrick: ['Заяц Патрик', 'патрик', 'заяц', 'patrick', 'hare'],
  claude: ['Клод', 'claude'],
  off: ['Убрать', 'спрятать', 'нет', 'off'],
}

export const KIND_NAMES: Record<Kind, string> = { dogs: 'Собаки', cats: 'Коты', hares: 'Кролик и заяц', claude: 'Клод' }

/** Said when the work is done. */
export const GLAD: Record<PetName, string> = {
  red: 'wow',
  black: 'wow',
  dalmatian: 'гав!',
  maineCoon: 'мяу',
  ragdoll: 'мурр',
  persian: 'мяу',
  rabbit: 'прыг!',
  patrick: 'вкусно',
  claude: 'готово',
}

/** Said over the head while it works; only who has something to say. */
export const BUSY: Partial<Record<PetName, string>> = { patrick: 'хрум-хрум' }

export const ABOUT = 'Выбрать питомца рядом со строкой ввода'
export const HINT = '[шиба | далматинец | патрик | … | убрать]'
export const HEADER = 'Питомец'
export const WHO = 'Кого посадить рядом со строкой ввода?'
export const WHICH = 'Кого именно?'
export const HERE = (name: string) => `${name} на месте. Спрятать: /pet убрать`
export const HIDDEN = 'Питомец спрятан. Вернуть: /pet'
export const KEPT = 'Питомец остался прежним.'
export const UNKNOWN = (names: string) => `Такого питомца нет. Есть: ${names}.`
