import React, { useRef, useState } from 'react';
import {
    ActivityIndicator,
    StyleSheet,
    TouchableOpacity,
    View,
    ViewStyle,
    FlatList,
} from 'react-native';
import AppText, { Variant } from './AppText';
import { hp, wp } from '@theme/spacing';
import { useUIStore } from '@store/UIStore';
import { darkTheme, lightTheme } from '@theme/colors';
// import VectorIcons, { iconLibName } from '@/theme/vectorIcon';
import RbSheetComponet from './RbSheetComponet';
import AppButton from './AppButton';

export interface DropDownItem {
    id: string | number;
    _id?: string | number;
    name: string;
}

interface DropDownFieldProps {
    data?: DropDownItem[];
    value?: any;
    onChange: (item: DropDownItem | DropDownItem[]) => void;
    error?: string;
    style?: ViewStyle | ViewStyle[];
    placeholder?: string;
    label?: string;
    height?: number;
    wrapperStyle?: ViewStyle | ViewStyle[];
    multiple?: boolean;
    textLength?: number;
    page?: number;
    totalPages?: number;
    loading?: boolean;
    onLoadMore?: () => void;
}

const DropDownField: React.FC<DropDownFieldProps> = ({
    data = [],
    value,
    onChange,
    error,
    style,
    placeholder = 'Select',
    label,
    height,
    wrapperStyle,
    multiple = false,
    textLength = 40,
    page = 1,
    totalPages = 1,
    loading = false,
    onLoadMore,
}) => {
    const { theme } = useUIStore();
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;
    const bottomSheetRef = useRef<any>(null);
    const [focused, setFocused] = useState(false);
    const [hasScrolled, setHasScrolled] = useState(false);

    const selectedValues: DropDownItem[] = multiple
        ? Array.isArray(value) ? value : []
        : value ? [value as DropDownItem] : [];

    const openSheet = () => {
        setFocused(true);
        bottomSheetRef.current?.open();
    };

    const closeSheet = () => setFocused(false);

    const handleSelectItem = (item: DropDownItem) => {
        if (multiple) {
            const alreadySelected = selectedValues.some(v => v._id === item._id || v.id === item.id);
            const updatedValues = alreadySelected
                ? selectedValues.filter(v => v._id !== item._id && v.id !== item.id)
                : [...selectedValues, item];
            onChange(updatedValues);
        } else {
            onChange(item);
            bottomSheetRef.current?.close();
            setFocused(false);
        }
    };

    const truncate = (text: string, length: number) => {
        if (text.length <= length) return text;
        return text.substring(0, length) + '...';
    };

    const renderSelectedText = () => {
        if (!selectedValues.length) return placeholder;
        return multiple
            ? selectedValues.map(v => v.name).join(', ')
            : selectedValues[0].name;
    };

    const renderItem = ({ item, index }: { item: DropDownItem; index: number }) => {
        const isSelected = selectedValues.some((v) => v._id === item._id || v.id === item.id);
        return (
            <TouchableOpacity
                key={item._id ?? item.id ?? index}
                style={[
                    styles.item,
                    {
                        borderBottomWidth: index === data.length - 1 ? 0 : 1,
                        borderColor: currentTheme.border,
                        backgroundColor: isSelected ? currentTheme.accentPrimary + '20' : currentTheme.surface,
                    }
                ]}
                onPress={() => handleSelectItem(item)}
            >
                <AppText variant={Variant.bodyMedium} color={currentTheme.textPrimary}>{item.name}</AppText>
                {/* {isSelected && (
                    <VectorIcons
                        iconName={multiple ? "check-square" : "check"}
                        name={iconLibName.Feather}
                        size={wp(5)}
                        color={currentTheme.accentPrimary}
                    />
                )} */}
            </TouchableOpacity>
        );
    };

    return (
        <View style={[styles.outerContainer, wrapperStyle]}>
            {label && (
                <AppText variant={Variant.bodyMedium} color={currentTheme.textPrimary} style={styles.label}>
                    {label}
                </AppText>
            )}

            <TouchableOpacity onPress={openSheet} activeOpacity={0.9}>
                <View
                    style={[
                        styles.inputWrapper,
                        { borderColor: error ? 'red' : (focused ? currentTheme.accentPrimary : currentTheme.border), backgroundColor: currentTheme.surface },
                        style,
                    ]}
                >
                    <AppText
                        style={[
                            styles.inputText,
                            { color: selectedValues.length ? currentTheme.textPrimary : currentTheme.textSecondary },
                        ]}
                        numberOfLines={1}
                    >
                        {truncate(renderSelectedText(), textLength)}
                    </AppText>

                    {/* <VectorIcons
                        iconName="chevron-down"
                        name={iconLibName.Ionicons}
                        size={wp(5)}
                        color={currentTheme.textSecondary}
                    /> */}
                </View>
            </TouchableOpacity>

            {error && <AppText variant={Variant.caption} color="red" style={styles.errorText}>{error}</AppText>}

            <RbSheetComponet
                ref={bottomSheetRef}
                height={height ?? hp(40)}
                bgColor={currentTheme.background}
                onClose={closeSheet}
            >
                <FlatList<DropDownItem>
                    data={data}
                    keyExtractor={(item, index) => (item._id ?? item.id ?? index).toString()}
                    renderItem={renderItem}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: hp(2) }}
                    onScrollBeginDrag={() => setHasScrolled(true)}
                    onEndReached={() => {
                        if (hasScrolled && !loading && page < totalPages) {
                            onLoadMore?.();
                        }
                    }}
                    onEndReachedThreshold={0.5}
                    ListFooterComponent={
                        loading ? (
                            <ActivityIndicator
                                style={{ marginVertical: 10 }}
                                color={currentTheme.accentPrimary}
                            />
                        ) : null
                    }
                />

                {multiple &&
                    <AppButton
                        onPress={() => bottomSheetRef.current?.close()}
                        style={styles.doneButton}
                        text="Done"
                    />}
            </RbSheetComponet>
        </View>
    );
};

export default DropDownField;

const styles = StyleSheet.create({
    outerContainer: {
        marginBottom: hp(2),
    },
    label: {
        marginBottom: hp(1),
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: hp(6.2),
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: wp(4),
    },
    inputText: {
        flex: 1,
        fontSize: hp(1.8),
    },
    errorText: {
        marginTop: hp(0.5),
    },
    item: {
        paddingVertical: hp(1.5),
        paddingHorizontal: wp(4),
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    doneButton: {
        marginTop: hp(2),
        width: wp(90),
        alignSelf: 'center',
    },
});