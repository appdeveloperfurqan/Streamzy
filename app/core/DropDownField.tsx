import React, { useRef, useState } from 'react';
import {
    ActivityIndicator,
    StyleSheet,
    TouchableOpacity,
    View,
    ViewStyle,
} from 'react-native';
import globalStyles from '@/styles/globalStyles';
import AppText, { Variant } from './AppText';
import { colors, hp, wp } from '@/theme';
import VectorIcons, { iconLibName } from '@/theme/vectorIcon';
import RbSheetComponet from './RbSheetComponet';
import AppButton from './AppButton';
import { truncateText } from '@/utilities/helperFunctions';
import { FlatList } from 'react-native';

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
    const bottomSheetRef = useRef<any>(null);
    const [focused, setFocused] = useState(false);
    const [hasScrolled, setHasScrolled] = useState(false)

    // Normalize value into array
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
            const alreadySelected = selectedValues.some(v => v._id === item._id);
            const updatedValues = alreadySelected
                ? selectedValues.filter(v => v._id !== item._id)
                : [...selectedValues, item];
            onChange(updatedValues);
        } else {
            onChange(item);
            bottomSheetRef.current?.close();
            setFocused(false);
        }
    };

    const renderSelectedText = () => {
        if (!selectedValues.length) return placeholder;
        return multiple
            ? selectedValues.map(v => v.name).join(', ')
            : selectedValues[0].name;
    };

    const renderItem = ({ item, index }: { item: DropDownItem; index: number }) => {
        const isSelected = selectedValues.some((v) => v._id === item._id);
        return (
            <TouchableOpacity
                key={item._id ?? index}
                style={{
                    paddingVertical: hp(1.5),
                    paddingHorizontal: wp(3),
                    borderBottomWidth: index === data.length - 1 ? 0 : 1,
                    borderColor: colors.borderGray,
                    backgroundColor: isSelected ? colors.lightBlue : colors.white,
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
                onPress={() => handleSelectItem(item)}
            >
                <AppText variant={Variant.body}>{item.name}</AppText>
                {isSelected && (
                    <VectorIcons
                        iconName={multiple ? "check-square" : "check"}
                        name={iconLibName.Feather}
                        size={wp(5)}
                        color={colors.primary}
                    />
                )}
            </TouchableOpacity>
        );
    };


    return (
        <View style={[globalStyles.fieldsMarginBottom, wrapperStyle]}>
            {label && (
                <AppText variant={Variant.bodyMedium} style={globalStyles.label}>
                    {label}
                </AppText>
            )}

            {/* Input Field */}
            <TouchableOpacity onPress={openSheet} activeOpacity={0.9}>
                <View
                    style={[
                        globalStyles.inputWrapper,
                        styles.inputWrapper,
                        { borderColor: focused ? colors.primary : colors.borderGray },
                        style,
                    ]}
                >
                    <AppText
                        style={[
                            globalStyles.input,
                            { color: selectedValues.length ? colors.black : colors.black_3 },
                        ]}
                    >
                        {truncateText(renderSelectedText(), textLength)}
                    </AppText>

                    <VectorIcons
                        iconName="chevron-down"
                        name={iconLibName.Ionicons}
                        size={wp(5)}
                        color={colors.black}
                    />
                </View>
            </TouchableOpacity>

            {error && <AppText style={globalStyles.error}>{error}</AppText>}

            {/* Bottom Sheet */}
            <RbSheetComponet
                ref={bottomSheetRef}
                height={height ?? hp(40)}
                bgColor={colors.white}
                onClose={closeSheet}
            >

                <FlatList<DropDownItem>
                    data={data}
                    keyExtractor={(item: any, index) => item._id ?? index.toString()}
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
                                color={colors.primary}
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
    inputWrapper: {
        borderWidth: 1,
        backgroundColor: colors.grayBg,
        height: hp(6.2),
    },
    scrollContainer: {
        paddingBottom: hp(2),
        marginBottom: hp(2),
        paddingHorizontal: wp(2),
    },
    sheetTitle: {
        marginLeft: wp(4),
        marginBottom: hp(1),
    },
    option: {
        ...globalStyles.rowJustify,
        padding: hp(1.5),
        paddingHorizontal: hp(2),
        borderBottomColor: colors.borderGray,
    },
    doneButton: {
        position: 'absolute',
        bottom: hp(4),
        alignSelf: 'center',
        width: wp(90),
        height: hp(5.5),
        ...globalStyles.center,
        borderRadius: hp(0.8),
    },
})