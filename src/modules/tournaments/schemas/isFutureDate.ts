export const isFutureDate = (val: string) => Date.parse(val) > Date.now();
