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
import UploadImage from "@/components/UploadImage";
import AppButton from "./AppButton";
import AppText, { Variant } from "./AppText";
import Pressable from "./Pressable";

import { DelIcon } from "@/assets/svg";
import VectorIcons, { iconLibName } from "@/theme/vectorIcon";
import { hp, wp, colors } from "@/theme";
import globalStyles from "@/styles/globalStyles";
import ToggleSwitch from "toggle-switch-react-native";
import UploadFileSection from "@/components/UploadFileSection";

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

const fieldTypeMap: Record<FieldType, ReactElement> = {
    textInput: <AppInputField />,
    profileImage: <UploadImage />,
    dropdown: <DropDownField />,
    datePicker: <DatePickerField />,
    phone: <PhoneInput />,
    uploadImage: <UploadImage />,
    toggle: <ToggleSwitch />,
    uploadFile: <View />,
    fieldArray: <View />,
};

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
                        variant="bodyMedium"
                        style={[globalStyles.label, { marginBottom: hp(1) }]}
                    >
                        {label}
                    </AppText>
                )}

                {fields.map((field, index) => {
                    const isDirty = !!dirtyFields?.[name as string]?.[index]?.name;

                    return (
                        <View
                            key={field.id}
                            style={[
                                globalStyles.flexRowGap,
                                { marginTop: hp(1), alignItems: "flex-start" },
                            ]}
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
                                        style={{ width: "82%" }}
                                        {...restProps}
                                    />
                                )}
                            />
                            <Pressable
                                onPress={() => remove(index)}
                                style={globalStyles.deleteButton}
                            >
                                <DelIcon height={wp(4)} width={wp(4)} />
                            </Pressable>
                        </View>
                    );
                })}

                <AppButton
                    text={`Add ${label || "Item"}`}
                    onPress={() => append({ name: "" })}
                    style={[globalStyles.addTask, { marginTop: hp(1) }]}
                    startIcon={
                        <VectorIcons
                            name={iconLibName.Octicons}
                            iconName="plus"
                            size={wp(5)}
                            color={colors.white}
                        />
                    }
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
                    case "profileImage":
                        return (
                            <UploadImage
                                value={value}
                                onChange={onChange}
                                error={error?.message}
                                isDirty={isDirty}
                            />
                        );
                    case "uploadFile":

                        return (
                            <UploadFileSection
                                value={value}
                                onChange={onChange}
                                error={error?.message}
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
                            <View style={[globalStyles.rowJustify, { marginBottom: hp(2) }]}>
                                <AppText variant={Variant.regularFont}>{label}</AppText>
                                <ToggleSwitch
                                    isOn={value}
                                    onColor={colors.primary}
                                    offColor={colors.borderGray}
                                    size="medium"
                                    onToggle={onChange}
                                />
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
