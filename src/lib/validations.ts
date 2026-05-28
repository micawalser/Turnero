// Funciones de validación para formularios

export interface ValidationError {
  field: string;
  message: string;
}

// Validación de email
export function validateEmail(email: string): string | null {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) return 'El email es requerido';
  if (!emailRegex.test(email)) return 'El email no es válido';
  return null;
}

// Validación de contraseña
export function validatePassword(password: string): string | null {
  if (!password) return 'La contraseña es requerida';
  if (password.length < 6) return 'La contraseña debe tener al menos 6 caracteres';
  return null;
}

// Validación de nombre
export function validateName(name: string): string | null {
  if (!name) return 'El nombre es requerido';
  if (name.length < 2) return 'El nombre debe tener al menos 2 caracteres';
  return null;
}

// Validación de teléfono
export function validatePhone(phone: string): string | null {
  const phoneRegex = /^\+?[\d\s\-\(\)]+$/;
  if (!phone) return 'El teléfono es requerido';
  if (!phoneRegex.test(phone)) return 'El teléfono no es válido';
  return null;
}

// Validación de fecha
export function validateDate(date: string): string | null {
  if (!date) return 'La fecha es requerida';
  const selectedDate = new Date(date);
  const today = new Date();
  if (selectedDate < today) return 'La fecha no puede ser anterior a hoy';
  return null;
}

// Validación de hora
export function validateTime(time: string): string | null {
  if (!time) return 'La hora es requerida';
  return null;
}

// Validación de formulario de login
export function validateLoginForm(data: { email: string; password: string }): ValidationError[] {
  const errors: ValidationError[] = [];
  
  const emailError = validateEmail(data.email);
  if (emailError) errors.push({ field: 'email', message: emailError });
  
  const passwordError = validatePassword(data.password);
  if (passwordError) errors.push({ field: 'password', message: passwordError });
  
  return errors;
}

// Validación de formulario de registro
export function validateRegisterForm(data: {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone?: string;
}): ValidationError[] {
  const errors: ValidationError[] = [];
  
  const nameError = validateName(data.name);
  if (nameError) errors.push({ field: 'name', message: nameError });
  
  const emailError = validateEmail(data.email);
  if (emailError) errors.push({ field: 'email', message: emailError });
  
  const passwordError = validatePassword(data.password);
  if (passwordError) errors.push({ field: 'password', message: passwordError });
  
  if (data.password !== data.confirmPassword) {
    errors.push({ field: 'confirmPassword', message: 'Las contraseñas no coinciden' });
  }
  
  if (data.phone) {
    const phoneError = validatePhone(data.phone);
    if (phoneError) errors.push({ field: 'phone', message: phoneError });
  }
  
  return errors;
}

// Validación de formulario de turno
export function validateAppointmentForm(data: {
  serviceId: string;
  date: string;
  time: string;
  clientName: string;
  clientPhone: string;
}): ValidationError[] {
  const errors: ValidationError[] = [];
  
  if (!data.serviceId) {
    errors.push({ field: 'serviceId', message: 'Debe seleccionar un servicio' });
  }
  
  const dateError = validateDate(data.date);
  if (dateError) errors.push({ field: 'date', message: dateError });
  
  const timeError = validateTime(data.time);
  if (timeError) errors.push({ field: 'time', message: timeError });
  
  const nameError = validateName(data.clientName);
  if (nameError) errors.push({ field: 'clientName', message: nameError });
  
  const phoneError = validatePhone(data.clientPhone);
  if (phoneError) errors.push({ field: 'clientPhone', message: phoneError });
  
  return errors;
} 