// Time Block Interface
export interface TimeBlock {
    id: string;
    startTime: Date;
    endTime: Date;
}

// Weekday enum
export enum Weekday {
    MONDAY = 'Monday',
    TUESDAY = 'Tuesday',
    WEDNESDAY = 'Wednesday',
    THURSDAY = 'Thursday',
    FRIDAY = 'Friday',
    SATURDAY = 'Saturday',
    SUNDAY = 'Sunday',
}

// Slot Duration Options (in minutes)
export enum SlotDuration {
    FIFTEEN = 15,
    THIRTY = 30,
    FORTY_FIVE = 45,
    SIXTY = 60,
}

// Availability Rule Interface
export interface AvailabilityRule {
    id: string;
    startDate: Date;
    endDate: Date;
    weekdays: Weekday[];
    timeBlocks: TimeBlock[];
    slotDuration: SlotDuration;
    createdAt?: Date;
    updatedAt?: Date;
}

// Excluded Date Interface
export interface ExcludedDate {
    id: string;
    date: Date;
    reason?: string;
}

// Doctor Availability Interface
export interface DoctorAvailability {
    doctorId: string;
    availabilityRules: AvailabilityRule[];
    excludedDates: ExcludedDate[];
    updatedAt?: Date;
}

// Form Data Types for Add/Edit Flow
export interface AvailabilityRuleFormData {
    startDate: Date | null;
    endDate: Date | null;
    weekdays: Weekday[];
    timeBlocks: TimeBlock[];
    slotDuration: SlotDuration;
}

export interface ExcludedDateFormData {
    date: Date | null;
    reason: string;
}

// Helper type for dropdown options
export interface DropdownOption {
    id: string | number;
    name: string;
}

