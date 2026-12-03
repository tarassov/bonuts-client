import type { ReactNode } from "react";
import type { Mode, Resolver, UseFormRegisterReturn } from "react-hook-form";
import { Theme } from "@mui/material/styles";
import { SystemStyleObject } from "@mui/system/styleFunctionSx/styleFunctionSx";

export enum FieldSize {
	xs = "xs",
	sm = "sm",
	md = "md",
	lg = "lg",
}

export type TSizeProps = {
	xs?: number;
	sm?: number;
	md?: number;
	lg?: number;
};

export type TPaddingProps = {
	padding?: {
		p?: number;
		pt?: number;
		pb?: number;
		pl?: number;
		pr?: number;
	};
};

export type TOffsetProps = {
	offsetBeforeElement?: TSizeProps;
	offsetAfterElement?: TSizeProps;
};

export type TGroupStyle = {
	border?: string;
	margin?: string;
	boxShadow?: number;
};

export type TFieldGroup = {
	className?: string;
	content?: ReactNode;
	description?: string;
	headerContent?: ReactNode;
	id: number;
	gap?: number;
	groups?: Array<TFieldGroup>;
	offset?: TOffsetProps;
	sx?: (theme: Theme) => SystemStyleObject<Theme>;
	title?: string;
} & TSizeProps &
	TPaddingProps;

export enum FieldType {
	password = "password",
	tags = "tags",
	imageUpload = "imageUpload",
	text = "text",
	number = "number",
	textarea = "textarea",
	date = "date",
	switch = "switch",
	radio = "radio",
}
export type TFormImageValue = {
	url: string;
	thumb: { url: string };
	preview: { url: string };
};
export type TFormPrimitiveValue = string | number | boolean | null;
export type TFormValueArray = Array<TFormPrimitiveValue>;
export type TFormValue = TFormPrimitiveValue | TFormValueArray | TFormImageValue | Array<TFormFieldSourceItem> | File | null | undefined;
export type TFormFieldSourceItem = { key: string | number; label?: string };
export type TFormFieldSource = Array<TFormFieldSourceItem>;
export type TFormField<T = Record<string, any>> = TSizeProps & {
	name: keyof T;
	label?: string;
	helperText?: string;
	// for switch type
	disabledLabel?: string;
	size: FieldSize;
	offset?: TOffsetProps;
	source?: TFormFieldSource;
	disabled?: boolean;
	readOnly?: boolean;
	image: boolean;
	placeholder?: string;
	type?: FieldType;
	rows?: number;
	maxRows?: number;
	minRows?: number;
	required?: boolean;
	loading?: boolean;
	maxValue?: number;
	minValue?: number;
	valueToOption?: (value: any) => string | number | Array<string | number> | Array<TFormFieldSourceItem>;
	optionToValue?: (value: TFormFieldSourceItem) => any;
	group?: number;
	onClick?: (value: TFormValue) => void;
	onImageChange?: (file: File) => void;
};

export type RegisterFunc = (name: string, options?: { required: boolean }) => UseFormRegisterReturn<any>;

export enum SubmitButtonVariant {
	default = "default",
	contained = "contained",
	brandGradient = "brandGradient",
}

export type TFormProps<T extends Record<string, any>> = {
	hasInitial?: boolean;
	initialValues?: T;
	formId: string;
	fields?: Array<TFormField<any>>;
	groups?: Array<TFieldGroup>;
	groupGap?: number;
	submitCaption?: string;
	submitButtonVariant?: SubmitButtonVariant;
	onLoad?: () => void;
	onCancel?: VoidFunction;
	onSubmit?: (values: T, onError?: (message?: string) => void) => Promise<{ data?: any; error?: any } | undefined> | undefined | void;
	onValidate?: (values: Array<Record<string, any>>) => boolean;
	children?: ReactNode;
	locale?: Locale;
	keepValuesOnSubmit?: boolean;
	keepDirtyOnInitialValuesChange?: boolean;
	isSubmitAlwaysVisible?: boolean;
	isSubmitDisabled?: boolean;
	isSubmitDisabledWhenInvalid?: boolean;
	isSubmitSticky?: boolean;
	validationMode?: Mode;
	resolver?: Resolver<any, any>;
};
