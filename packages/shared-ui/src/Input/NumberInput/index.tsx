import { ForwardRefRenderFunction } from 'react';
import { NumericFormat, NumberFormatValues } from 'react-number-format';

interface NumberFormattedInputProps {
	onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
	name: string;
}

export const numberFormattedInput: ForwardRefRenderFunction<
	HTMLInputElement,
	NumberFormattedInputProps
> = (props, ref) => {
	const { onChange, name, ...other } = props;

	return (
		<NumericFormat
			{...other}
			getInputRef={ref}
			onValueChange={(values: NumberFormatValues) => {
				onChange({
					// @ts-expect-error: Type '{ name: string; value: string; }' is not assignable to type 'EventTarget & HTMLInputElement'
					target: {
						name,
						value: values.value,
					},
				});
			}}
			thousandSeparator
			valueIsNumericString
		/>
	);
};
