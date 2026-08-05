import Numeral from 'numeral';

export const in1000 = (number: number) => Numeral(number).format('0,0.00');
