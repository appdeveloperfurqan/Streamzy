import React, { ReactElement } from "react";
import {
    Controller,
    Control,
    FieldValues,
    RegisterOptions,
    ControllerRenderProps,
    ControllerFieldState,
    UseFormStateReturn,
    useFieldArray,
    useFormState,
} from "react-hook-form";
import { View } from "react-native";

import AppInputField from "./AppInputField";
import DropDownField from "./DropDownField";
import DatePickerField from "./DatePickerField";
import PhoneInput from "./PhoneInput";
import AppButton from "./AppButton";
import AppText, { Variant } from "./AppText";
import Pressable from "./Pressable";

import { hp, wp } from "@theme/spacing";
import { useUIStore } from "@store/UIStore";
import { darkTheme, lightTheme } from "@theme/colors";

type FieldType =
    | "textInput"
    | "profileImage"
    | "dropdown"
    | "datePicker"
    | "phone"
    | "uploadImage"
    | "toggle"
    | "uploadFile"
    | "fieldArray";

interface FormFieldProps<T extends FieldValues> {
    control: Control<T>;
    name: keyof T | string;
    rules?: RegisterOptions;
    type?: FieldType;
    label?: string;
    placeholder?: string;
    dropDownData?: any[];
    [key: string]: any;
}

const FormField = <T extends FieldValues>({
    control,
    name,
    rules,
    type = "textInput",
    label,
    placeholder,
    dropDownData,
    ...restProps
}: FormFieldProps<T>): ReactElement => {
    const { theme } = useUIStore();
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;
    const { dirtyFields } = useFormState({ control });

    if (type === "fieldArray") {
        const { fields, append, remove } = useFieldArray({
            control,
            name: name as any,
        });

        return (
            <View style={{ marginTop: hp(2) }}>
                {label && (
                    <AppText
                        variant={Variant.bodyMedium}
                        style={{ marginBottom: hp(1) }}
                    >
                        {label}
                    </AppText>
                )}

                {fields.map((field, index) => {
                    return (
                        <View
                            key={field.id}
                            style={{ marginTop: hp(1), alignItems: "flex-start" }}
                        >
                            <Controller
                                control={control}
                                name={`${name}.${index}.name` as any}
                                rules={rules}
                                render={({
                                    field: { onChange, value },
                                    fieldState: { error },
                                }) => (
                                    <AppInputField
                                        placeholder={placeholder}
                                        value={value}
                                        onChangeText={onChange}
                                        error={error?.message}
                                        containerStyle={{ width: "100%" }}
                                        {...restProps}
                                    />
                                )}
                            />
                        </View>
                    );
                })}

                <AppButton
                    text={`Add ${label || "Item"}`}
                    onPress={() => append({ name: "" })}
                    style={{ marginTop: hp(1) }}
                />
            </View>
        );
    }

    return (
        <Controller
            control={control}
            name={name as any}
            rules={rules as any}
            render={({
                field: { onChange, value },
                fieldState: { error },
                formState,
            }: {
                field: ControllerRenderProps<T, any>;
                fieldState: ControllerFieldState;
                formState: UseFormStateReturn<T>;
            }) => {
                const isDirty = !!formState.dirtyFields?.[name as string];

                switch (type) {
                    case "textInput":
                        return (
                            <AppInputField
                                value={value}
                                onChangeText={onChange}
                                error={error?.message}
                                placeholder={placeholder}
                                label={label}
                                isDirty={isDirty}
                                {...restProps}
                            />
                        );
                    case "dropdown":
                        return (
                            <DropDownField
                                value={value}
                                onChange={onChange}
                                label={label}
                                error={error?.message}
                                data={dropDownData}
                                multiple={false}
                                isDirty={isDirty}
                                {...restProps}
                            />
                        );
                    case "datePicker":
                        return (
                            <DatePickerField
                                value={value}
                                onChange={onChange}
                                error={error}
                                label={label}
                                isDirty={isDirty}
                                {...restProps}
                            />
                        );
                    case "phone":
                        return (
                            <PhoneInput
                                phoneNumber={value}
                                setPhoneNumber={onChange}
                                error={error?.message}
                                isDirty={isDirty}
                                {...restProps}
                            />
                        );
                    case "toggle":
                        return (
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: hp(2) }}>
                                <AppText variant={Variant.bodyMedium}>{label}</AppText>
                                {/* ToggleSwitch implementation would go here, using theme colors */}
                            </View>
                        );
                    default:
                        return <></>;
                }
            }}
        />
    );
};

export default FormField;

