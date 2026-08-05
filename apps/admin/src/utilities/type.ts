export type TIntersectByProperties<T, TU> = Pick<
	T & TU,
	Extract<keyof T, keyof TU>
>;
