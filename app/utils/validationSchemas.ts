import { RegisterOptions } from "react-hook-form"

export const signinRules = {
  email: {
    required: 'Email is required',
  },
  password: {
    required: 'Password is required',
  },
}

export const signupRules = (watch) => ({
  name: {
    required: 'Name is required',
  },
  email: {
    required: 'Email is required',
  },
  phone: {
    required: 'Phone number is required',
    pattern: {
      value: /^(?:\+92|0)?3[0-9]{9}$/,
      message: 'Invalid phone number',
    },
  },
  password: {
    required: 'Password is required',
    minLength: {
      value: 6,
      message: 'Password must be at least 6 characters',
    },
  },
  confirmPassword: {
    required: 'Confirm password is required',
    validate: (value) =>
      value === watch('password') || 'Passwords do not match',
  },
})



export const forgotRules = {
  phone: {
    required: 'Phone number is required',
    pattern: {
      value: /^(?:\+92|0)?3[0-9]{9}$/,
      message: 'Invalid phone number',
    },
  },
}

export const resetPasswordRules = {
  password: {
    required: 'Password is required',
    minLength: {
      value: 6,
      message: 'Password must be at least 6 characters',
    },
    pattern: {
      value: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*?&]{6,}$/,
      message: 'Password must contain at least one letter and one number',
    },
  },
  confirmPassword: {
    required: 'Confirm Password is required',
    validate: (value, context) => {
      if (!context?.password) return true
      return value === context.password || 'Passwords do not match'
    },
  },
}

export const addProductValidation = {
  name: {
    required: 'Product name is required',
  },
  category: {
    required: 'Category is required',
  },
  weight: {
    required: 'Weight is required',
  },
  price: {
    required: 'Price is required',
  },
  description: {
    required: 'Description is required',
  },
  images: {
    required: 'At least one image is required',
    validate: (value) => value.length > 0 || 'At least one image is required',
  },
}

export const supportFormRules = {
  name: {
    required: 'Name is required',
    minLength: {
      value: 3,
      message: 'Name must be at least 3 characters',
    },
  },
  email: {
    required: 'Email is required',
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: 'Enter a valid email address',
    },
  },
  message: {
    required: 'Message is required',
    minLength: {
      value: 10,
      message: 'Message should be at least 10 characters',
    },
  },
}
export const changePasswordRules = (watch) => ({
  oldPassword: {
    required: 'Old password is required',
  },
  newPassword: {
    required: 'New password is required',
    minLength: {
      value: 6,
      message: 'New password must be at least 6 characters',
    },
  },
  confirmPassword: {
    required: 'Confirm password is required',
    validate: (value) =>
      value === watch('newPassword') || 'Passwords do not match',
  },
})

export const editProfileRules = (watch) => ({
  name: {
    required: 'Name is required',
  },
  email: {
    required: 'Email is required',
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: 'Enter a valid email address',
    },
  },
  phone: {
    required: 'Phone number is required',
    pattern: {
      value: /^(?:\+92|0)?3[0-9]{9}$/,
      message: 'Invalid phone number',
    },
  },
})


export const taskValidation: Record<string, RegisterOptions> = {
  title: {
    required: "Title is required",
  },
  project: {
    required: "Project is required",
  },
  description: {
    required: "Description is required",
    minLength: {
      value: 5,
      message: "Description must be at least 5 characters",
    },
  },
  priority: {
    required: "Priority is required",
  },
  assignee: {
    required: "Assignee is required",
  },
  estimatedHours: {
    required: "Estimated hours are required",
    pattern: {
      value: /^[0-9]+$/,
      message: "Estimated hours must be a number",
    },
  },
  dueDate: {
    required: "Due date is required",
  },
};

export const activityValidation = {
  activityType: {
    required: 'Activity type is required',
  },
  relatedTask: {},
  timeSpent: {
    required: 'Time spent is required',
    pattern: {
      value: /^[0-9]+$/,
      message: 'Time spent must be a valid number',
    },
  },
  description: {
    required: 'Description is required',
    minLength: {
      value: 3,
      message: 'Description must be at least 3 characters',
    },
  },
  notes: {},
}