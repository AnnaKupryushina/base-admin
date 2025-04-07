export function changeElements<T>(array: T[], index: number) {
  const newArray = [...array];

  newArray.splice(index, 2, array[index + 1], array[index]); //TODO fix me

  return newArray;
}
