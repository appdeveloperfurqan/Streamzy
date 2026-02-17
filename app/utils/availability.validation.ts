import * as Yup from 'yup';
import { Weekday, SlotDuration } from 'app/types/availability.types';

// Helper function to check if end date is after start date
const isEndDateValid = (endDate: Date | null, context: any) => {
    const startDate = context.parent.startDate;
    if (!startDate || !endDate) return true;
    return endDate >= startDate;
};

// Helper function to check if time blocks overlap
const hasNoOverlap = (timeBlocks: any[]) => {
    if (!timeBlocks || timeBlocks.length <= 1) return true;

    const sortedBlocks = [...timeBlocks].sort((a, b) => {
        return a.startTime.getTime() - b.startTime.getTime();
    });

    for (let i = 0; i < sortedBlocks.length - 1; i++) {
        const currentEnd = sortedBlocks[i].endTime.getTime();
        const nextStart = sortedBlocks[i + 1].startTime.getTime();

        if (currentEnd > nextStart) {
            return false;
        }
    }
    return true;
};

// Time Block Validation Schema
export const timeBlockSchema = Yup.object().shape({
    id: Yup.string().required(),
    startTime: Yup.date()
        .required('Start time is required')
        .typeError('Invalid start time'),
    endTime: Yup.date()
        .required('End time is required')
        .typeError('Invalid end time')
        .test(
            'is-after-start',
            'End time must be after start time',
            function (endTime) {
                const { startTime } = this.parent;
                if (!startTime || !endTime) return true;
                return endTime.getTime() > startTime.getTime();
            }
        ),
});

// Availability Rule Form Validation Schema
export const availabilityRuleFormSchema = Yup.object().shape({
    startDate: Yup.date()
        .required('Start date is required')
        .typeError('Invalid start date'),
    endDate: Yup.date()
        .required('End date is required')
        .typeError('Invalid end date')
        .test(
            'is-after-start',
            'End date must be on or after start date',
            isEndDateValid
        ),
    weekdays: Yup.array()
        .of(Yup.string().oneOf(Object.values(Weekday)))
        .min(1, 'At least one weekday must be selected')
        .required('Weekdays are required'),
    timeBlocks: Yup.array()
        .of(timeBlockSchema)
        .min(1, 'At least one time block is required')
        .test(
            'no-overlap',
            'Time blocks must not overlap',
            hasNoOverlap
        )
        .required('Time blocks are required'),
    slotDuration: Yup.number()
        .oneOf(Object.values(SlotDuration).filter(v => typeof v === 'number') as number[])
        .required('Slot duration is required'),
});

// Excluded Date Form Validation Schema
export const excludedDateFormSchema = Yup.object().shape({
    date: Yup.date()
        .required('Date is required')
        .typeError('Invalid date'),
    reason: Yup.string()
        .max(200, 'Reason must be 200 characters or less')
        .optional(),
});

// Validation for excluded date within availability range
export const validateExcludedDateInRange = (
    excludedDate: Date,
    availabilityRules: any[]
): boolean => {
    if (!availabilityRules || availabilityRules.length === 0) {
        return false;
    }

    return availabilityRules.some(rule => {
        const ruleStart = new Date(rule.startDate).setHours(0, 0, 0, 0);
        const ruleEnd = new Date(rule.endDate).setHours(23, 59, 59, 999);
        const excludedTime = new Date(excludedDate).setHours(12, 0, 0, 0);

        return excludedTime >= ruleStart && excludedTime <= ruleEnd;
    });
};
