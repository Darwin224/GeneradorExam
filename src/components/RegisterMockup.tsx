import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { GraduationCap, User, Mail, Lock, Building2, AlertCircle, CheckCircle2, Eye, EyeOff } from "lucide-react";
import { useState } from "react";

interface RegisterMockupProps {
  onNavigate?: (page: string) => void;
}

export function RegisterMockup({ onNavigate }: RegisterMockupProps) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    institution: "",
    country: "",
    password: "",
    confirmPassword: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [passwordErrors, setPasswordErrors] = useState<string[]>([]);
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password: string) => {
    const errors: string[] = [];
    
    if (password.length < 8) {
      errors.push("Debe tener al menos 8 caracteres");
    }
    if (!/[A-Z]/.test(password)) {
      errors.push("Debe contener al menos una mayúscula");
    }
    if (!/[a-z]/.test(password)) {
      errors.push("Debe contener al menos una minúscula");
    }
    if (!/[0-9]/.test(password)) {
      errors.push("Debe contener al menos un número");
    }
    
    return errors;
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setSubmitError("");

    // Validaciones específicas
    if (field === 'email') {
      if (value && !validateEmail(value)) {
        setEmailError("Por favor, ingresa un correo electrónico válido");
      } else {
        setEmailError("");
      }
    }

    if (field === 'password') {
      const errors = validatePassword(value);
      setPasswordErrors(errors);
      
      // Revalidar confirmación
      if (formData.confirmPassword && value !== formData.confirmPassword) {
        setConfirmPasswordError("Las contraseñas no coinciden");
      } else if (formData.confirmPassword) {
        setConfirmPasswordError("");
      }
    }

    if (field === 'confirmPassword') {
      if (value && value !== formData.password) {
        setConfirmPasswordError("Las contraseñas no coinciden");
      } else {
        setConfirmPasswordError("");
      }
    }
  };

  const isPasswordValid = formData.password && passwordErrors.length === 0;
  const isConfirmPasswordValid = formData.confirmPassword && !confirmPasswordError && formData.confirmPassword === formData.password;

  const isFormValid = () => {
    return (
      formData.firstName &&
      formData.lastName &&
      formData.email &&
      validateEmail(formData.email) &&
      formData.institution &&
      formData.country &&
      isPasswordValid &&
      isConfirmPasswordValid
    );
  };

  const handleRegister = async () => {
    if (!isFormValid()) {
      setSubmitError("Por favor, completa todos los campos correctamente");
      return;
    }

    setIsLoading(true);
    setSubmitError("");

    try {
      // CONEXIÓN CON EL BACKEND PARA REGISTRO
      const response = await fetch('http://localhost:8000/api/register', { //<---
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nombre: formData.firstName,
          apellidos: formData.lastName,
          email: formData.email,
          institucion: formData.institution,
          pais: formData.country,
          password: formData.password
        })
      });

      const data = await response.json();

      if (response.ok) {
        // Registro exitoso , redirie a login
        onNavigate?.('login');
      } else {
        // Error del backend
        setSubmitError(data.error || "Error en el registro");
      }
    } catch (error) {
      setSubmitError("Error de conexión con el servidor");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-8 text-white">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-12 w-12 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
                <GraduationCap className="h-7 w-7 text-white" />
              </div>
              <span className="text-2xl font-bold">ExamAI</span>
            </div>
            <h1 className="text-3xl font-bold mb-2">Crear Nueva Cuenta</h1>
            <p className="text-indigo-100">Completa el formulario para registrarte en la plataforma</p>
          </div>

          {/* Form */}
          <div className="p-8 lg:p-12">
            <div className="space-y-6">
              {/* Personal Information */}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900">Información Personal</h3>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">Nombre *</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <Input
                        id="firstName"
                        type="text"
                        placeholder="Juan"
                        className="pl-10 h-12"
                        value={formData.firstName}
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="lastName">Apellidos *</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <Input
                        id="lastName"
                        type="text"
                        placeholder="Pérez García"
                        className="pl-10 h-12"
                        value={formData.lastName}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                        disabled={isLoading}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email-register">Correo Electrónico *</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      id="email-register"
                      type="email"
                      placeholder="correo@ejemplo.com"
                      className={`pl-10 pr-10 h-12 ${emailError ? 'border-red-500 focus-visible:ring-red-500' : formData.email && !emailError ? 'border-green-500 focus-visible:ring-green-500' : ''}`}
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      disabled={isLoading}
                    />
                    {emailError && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        <AlertCircle className="h-5 w-5 text-red-500" />
                      </div>
                    )}
                    {formData.email && !emailError && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                      </div>
                    )}
                  </div>
                  {emailError && (
                    <p className="text-sm text-red-600 flex items-center gap-1">
                      {emailError}
                    </p>
                  )}
                </div>
              </div>

              {/* Organization Information */}
              <div className="space-y-4 pt-4 border-t">
                <h3 className="font-semibold text-gray-900">Información Académica</h3>
                
                <div className="space-y-2">
                  <Label htmlFor="institution">Institución Académica *</Label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      id="institution"
                      type="text"
                      placeholder="Universidad Nacional Autónoma"
                      className="pl-10 h-12"
                      value={formData.institution}
                      onChange={(e) => handleInputChange('institution', e.target.value)}
                      disabled={isLoading}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="country">País *</Label>
                  <div className="relative">
                    <Input
                      id="country"
                      type="text"
                      placeholder="Ej: México, España, Colombia..."
                      className="h-12"
                      value={formData.country}
                      onChange={(e) => handleInputChange('country', e.target.value)}
                      disabled={isLoading}
                    />
                  </div>
                </div>
              </div>

              {/* Security */}
              <div className="space-y-4 pt-4 border-t">
                <h3 className="font-semibold text-gray-900">Seguridad</h3>
                
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="password-register">Contraseña *</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <Input
                        id="password-register"
                        type={showPassword ? "text" : "password"}
                        placeholder="Mínimo 8 caracteres"
                        className={`pl-10 pr-20 h-12 ${passwordErrors.length > 0 && formData.password ? 'border-red-500 focus-visible:ring-red-500' : isPasswordValid ? 'border-green-500 focus-visible:ring-green-500' : ''}`}
                        value={formData.password}
                        onChange={(e) => handleInputChange('password', e.target.value)}
                        disabled={isLoading}
                      />
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                        {isPasswordValid && (
                          <CheckCircle2 className="h-5 w-5 text-green-500" />
                        )}
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="text-gray-400 hover:text-gray-600"
                          disabled={isLoading}
                        >
                          {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                        </button>
                      </div>
                    </div>
                    {formData.password && (
                      <div className="space-y-1">
                        <p className="text-xs font-medium text-gray-700">Requisitos de la contraseña:</p>
                        <div className="space-y-1">
                          <div className={`flex items-center gap-2 text-xs ${formData.password.length >= 8 ? 'text-green-600' : 'text-gray-500'}`}>
                            <CheckCircle2 className={`h-3 w-3 ${formData.password.length >= 8 ? 'text-green-600' : 'text-gray-400'}`} />
                            <span>Al menos 8 caracteres</span>
                          </div>
                          <div className={`flex items-center gap-2 text-xs ${/[A-Z]/.test(formData.password) ? 'text-green-600' : 'text-gray-500'}`}>
                            <CheckCircle2 className={`h-3 w-3 ${/[A-Z]/.test(formData.password) ? 'text-green-600' : 'text-gray-400'}`} />
                            <span>Al menos una mayúscula</span>
                          </div>
                          <div className={`flex items-center gap-2 text-xs ${/[a-z]/.test(formData.password) ? 'text-green-600' : 'text-gray-500'}`}>
                            <CheckCircle2 className={`h-3 w-3 ${/[a-z]/.test(formData.password) ? 'text-green-600' : 'text-gray-400'}`} />
                            <span>Al menos una minúscula</span>
                          </div>
                          <div className={`flex items-center gap-2 text-xs ${/[0-9]/.test(formData.password) ? 'text-green-600' : 'text-gray-500'}`}>
                            <CheckCircle2 className={`h-3 w-3 ${/[0-9]/.test(formData.password) ? 'text-green-600' : 'text-gray-400'}`} />
                            <span>Al menos un número</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirm-password">Confirmar Contraseña *</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <Input
                        id="confirm-password"
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Repite la contraseña"
                        className={`pl-10 pr-20 h-12 ${confirmPasswordError ? 'border-red-500 focus-visible:ring-red-500' : isConfirmPasswordValid ? 'border-green-500 focus-visible:ring-green-500' : ''}`}
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                        disabled={isLoading}
                      />
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                        {isConfirmPasswordValid && (
                          <CheckCircle2 className="h-5 w-5 text-green-500" />
                        )}
                        {confirmPasswordError && (
                          <AlertCircle className="h-5 w-5 text-red-500" />
                        )}
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="text-gray-400 hover:text-gray-600"
                          disabled={isLoading}
                        >
                          {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                        </button>
                      </div>
                    </div>
                    {confirmPasswordError && (
                      <p className="text-sm text-red-600 flex items-center gap-1">
                        {confirmPasswordError}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Error Message */}
              {submitError && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="text-sm text-red-800 flex items-center gap-2">
                    <AlertCircle className="h-4 w-4" />
                    {submitError}
                  </p>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <Button
                  variant="outline"
                  className="flex-1 h-12"
                  onClick={() => onNavigate?.('login')}
                  disabled={isLoading}
                >
                  Cancelar
                </Button>
                <Button
                  className="flex-1 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                  onClick={handleRegister}
                  disabled={isLoading || !isFormValid()}
                >
                  {isLoading ? "Creando cuenta..." : "Crear Cuenta"}
                </Button>
              </div>

              <div className="text-center text-sm text-gray-600 pt-4">
                ¿Ya tienes una cuenta?{" "}
                <button 
                  onClick={() => onNavigate?.('login')}
                  className="text-indigo-600 hover:text-indigo-700 font-semibold"
                  disabled={isLoading}
                >
                  Inicia sesión aquí
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}