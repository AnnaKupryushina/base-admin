export function insertElement<T>(array: T[], index: number, elementToInsert: T) {
  const newArray = [...array];
  newArray.splice(index + 1, 0, elementToInsert); //TODO fix me

  return newArray;
}
