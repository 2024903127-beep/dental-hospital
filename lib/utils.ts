export const validateEmail = (email: string): boolean => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

export const validatePhone = (phone: string): boolean => {
  const re = /^[\d\s\-\+\(\)]{10,}$/
  return re.test(phone)
}

export const validateForm = (data: {
  name: string
  phone: string
  email: string
  date: string
  time: string
  service: string
}) => {
  const errors: Record<string, string> = {}

  if (!data.name.trim()) {
    errors.name = 'Full name is required'
  } else if (data.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters'
  }

  if (!data.phone.trim()) {
    errors.phone = 'Phone number is required'
  } else if (!validatePhone(data.phone)) {
    errors.phone = 'Please enter a valid phone number'
  }

  if (!data.email.trim()) {
    errors.email = 'Email is required'
  } else if (!validateEmail(data.email)) {
    errors.email = 'Please enter a valid email address'
  }

  if (!data.date) {
    errors.date = 'Preferred date is required'
  } else {
    const selectedDate = new Date(data.date)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    if (selectedDate < today) {
      errors.date = 'Please select a future date'
    }
  }

  if (!data.time) {
    errors.time = 'Preferred time is required'
  }

  if (!data.service) {
    errors.service = 'Please select a service'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

export const formatPhone = (phone: string): string => {
  return phone.replace(/\D/g, '')
}

export const getInitials = (name: string): string => {
  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}
