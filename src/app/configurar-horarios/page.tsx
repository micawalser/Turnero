'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface DaySchedule {
  id: string;
  name: string;
  shortName: string;
  enabled: boolean;
  isVacation: boolean;
  shifts: TimeShift[];
}

interface TimeShift {
  id: string;
  startTime: string;
  endTime: string;
}

export default function ConfigurarHorariosPage() {
  const [schedules, setSchedules] = useState<DaySchedule[]>([
    {
      id: 'monday',
      name: 'Lunes',
      shortName: 'Lun',
      enabled: false,
      isVacation: false,
      shifts: []
    },
    {
      id: 'tuesday',
      name: 'Martes',
      shortName: 'Mar',
      enabled: false,
      isVacation: false,
      shifts: []
    },
    {
      id: 'wednesday',
      name: 'Miércoles',
      shortName: 'Mié',
      enabled: false,
      isVacation: false,
      shifts: []
    },
    {
      id: 'thursday',
      name: 'Jueves',
      shortName: 'Jue',
      enabled: false,
      isVacation: false,
      shifts: []
    },
    {
      id: 'friday',
      name: 'Viernes',
      shortName: 'Vie',
      enabled: false,
      isVacation: false,
      shifts: []
    },
    {
      id: 'saturday',
      name: 'Sábado',
      shortName: 'Sáb',
      enabled: false,
      isVacation: false,
      shifts: []
    },
    {
      id: 'sunday',
      name: 'Domingo',
      shortName: 'Dom',
      enabled: false,
      isVacation: false,
      shifts: []
    }
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedDays, setSelectedDays] = useState<string[]>([]);
  const [timeRanges, setTimeRanges] = useState<{startTime: string, endTime: string}[]>([
    { startTime: '09:00', endTime: '18:00' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleToggleDay = (dayId: string) => {
    setSchedules(prev => prev.map(day => 
      day.id === dayId 
        ? { ...day, enabled: !day.enabled, isVacation: false }
        : day
    ));
  };

  const handleToggleVacation = (dayId: string) => {
    setSchedules(prev => prev.map(day => 
      day.id === dayId 
        ? { ...day, isVacation: !day.isVacation, enabled: day.isVacation }
        : day
    ));
  };

  const handleTimeChange = (dayId: string, shiftId: string, field: 'startTime' | 'endTime', value: string) => {
    setSchedules(prev => prev.map(day => 
      day.id === dayId 
        ? {
            ...day,
            shifts: day.shifts.map(shift => 
              shift.id === shiftId 
                ? { ...shift, [field]: value }
                : shift
            )
          }
        : day
    ));
  };

  const removeShift = (dayId: string, shiftId: string) => {
    setSchedules(prev => prev.map(day => 
      day.id === dayId 
        ? {
            ...day,
            shifts: day.shifts.filter(shift => shift.id !== shiftId)
          }
        : day
    ));
  };

  const handleSelectPreset = (preset: 'weekdays' | 'all') => {
    if (preset === 'weekdays') {
      setSelectedDays(['monday', 'tuesday', 'wednesday', 'thursday', 'friday']);
    } else if (preset === 'all') {
      setSelectedDays(['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']);
    }
  };

  const handleToggleDaySelection = (dayId: string) => {
    setSelectedDays(prev => 
      prev.includes(dayId) 
        ? prev.filter(id => id !== dayId)
        : [...prev, dayId]
    );
  };

  const handleClearSelection = () => {
    setSelectedDays([]);
  };

  const handleApplySchedule = () => {
    if (selectedDays.length === 0) {
      alert('Selecciona al menos un día');
      return;
    }

    // Verificar duplicados para todos los rangos de tiempo
    const hasDuplicate = selectedDays.some(dayId => {
      const day = schedules.find(d => d.id === dayId);
      return day?.shifts.some(shift => 
        timeRanges.some(range => 
          range.startTime === shift.startTime && range.endTime === shift.endTime
        )
      );
    });

    if (hasDuplicate) {
      alert('Ya existe un horario con ese rango de tiempo en los días seleccionados');
      return;
    }

    setSchedules(prev => prev.map(day => 
      selectedDays.includes(day.id)
        ? {
            ...day,
            enabled: true,
            isVacation: false,
            shifts: [
              ...day.shifts,
              ...timeRanges.map(range => ({
                id: Date.now().toString() + Math.random(),
                startTime: range.startTime,
                endTime: range.endTime
              }))
            ]
          }
        : day
    ));

    setShowAddModal(false);
    setSelectedDays([]);
    setTimeRanges([{ startTime: '09:00', endTime: '18:00' }]);
  };

  const addTimeRange = () => {
    setTimeRanges(prev => [...prev, { startTime: '09:00', endTime: '18:00' }]);
  };

  const removeTimeRange = (index: number) => {
    if (timeRanges.length > 1) {
      setTimeRanges(prev => prev.filter((_, i) => i !== index));
    }
  };

  const updateTimeRange = (index: number, field: 'startTime' | 'endTime', value: string) => {
    setTimeRanges(prev => prev.map((range, i) => 
      i === index ? { ...range, [field]: value } : range
    ));
  };

  const handleContinue = async () => {
    const enabledDays = schedules.filter(day => day.enabled);
    
    if (enabledDays.length === 0) {
      alert('Debes habilitar al menos un día de trabajo');
      return;
    }

    setIsLoading(true);
    
    // TODO: Guardar configuración de horarios
    console.log('Horarios configurados:', schedules);
    
    setTimeout(() => {
      setIsLoading(false);
      router.push('/configurar-servicio');
    }, 1000);
  };

  const enabledDays = schedules.filter(day => day.enabled).length;
  const vacationDays = schedules.filter(day => day.isVacation).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-block mb-6">
            <div className="flex items-center justify-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">T</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">turnero</span>
            </div>
          </Link>
          
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 md:mb-4">
            Configurar horarios <span className="inline-block">⚙️</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Define tu disponibilidad semanal para recibir turnos
          </p>
        </div>

        {/* Schedule Configuration */}
        <div className="bg-white rounded-xl md:rounded-2xl p-6 md:p-8 shadow-lg border border-gray-100 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900">
              Configuración de horarios
            </h3>
            <button
              onClick={() => setShowAddModal(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>Agregar horarios</span>
            </button>
          </div>

          <div className="space-y-4">
            {schedules.map((day) => (
              <div
                key={day.id}
                className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                  day.isVacation
                    ? 'border-red-500 bg-red-50'
                    : day.enabled
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="text-lg font-semibold text-gray-900 min-w-[60px]">
                      {day.shortName}
                    </div>
                    
                    <div className="flex space-x-2">
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={day.enabled && !day.isVacation}
                          onChange={() => handleToggleDay(day.id)}
                          disabled={day.isVacation}
                          className="sr-only peer"
                        />
                        <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600 peer-disabled:opacity-50"></div>
                        <span className="ml-2 text-sm text-gray-700">Trabajo</span>
                      </label>

                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={day.isVacation}
                          onChange={() => handleToggleVacation(day.id)}
                          className="sr-only peer"
                        />
                        <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-red-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-red-600"></div>
                        <span className="ml-2 text-sm text-gray-700">Vacaciones</span>
                      </label>
                    </div>
                  </div>
                </div>

                {day.isVacation && (
                  <div className="text-center py-4">
                    <div className="text-red-600 font-semibold">🏖️ Día de vacaciones</div>
                    <p className="text-sm text-red-500">No disponible para turnos</p>
                  </div>
                )}

                {day.enabled && !day.isVacation && day.shifts.length > 0 && (
                  <div className="space-y-3">
                    {day.shifts.map((shift, index) => (
                      <div key={shift.id} className="flex items-center space-x-3 p-3 bg-white rounded-lg border">
                        <div className="flex items-center space-x-2">
                          <input
                            type="time"
                            value={shift.startTime}
                            onChange={(e) => handleTimeChange(day.id, shift.id, 'startTime', e.target.value)}
                            className="px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                          <span className="text-gray-500">-</span>
                          <input
                            type="time"
                            value={shift.endTime}
                            onChange={(e) => handleTimeChange(day.id, shift.id, 'endTime', e.target.value)}
                            className="px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                        
                        <button
                          onClick={() => removeShift(day.id, shift.id)}
                          className="px-2 py-1 text-sm bg-red-100 text-red-600 rounded hover:bg-red-200 transition-colors"
                        >
                          Eliminar
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {day.enabled && !day.isVacation && day.shifts.length === 0 && (
                  <div className="text-center py-4 text-gray-500">
                    No hay turnos configurados
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="bg-blue-50 rounded-xl p-6 mb-8 border border-blue-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-blue-600">{enabledDays}</div>
              <div className="text-sm text-blue-800">Días de trabajo</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-red-600">{vacationDays}</div>
              <div className="text-sm text-red-800">Días de vacaciones</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-600">{7 - enabledDays - vacationDays}</div>
              <div className="text-sm text-gray-800">Días libres</div>
            </div>
          </div>
        </div>

        {/* Continue Button */}
        <div className="text-center mb-6">
          <button
            onClick={handleContinue}
            disabled={enabledDays === 0 || isLoading}
            className={`w-full px-8 md:px-12 py-3 md:py-4 rounded-xl text-lg md:text-xl font-semibold transition-all duration-300 transform ${
              enabledDays > 0 && !isLoading
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 hover:scale-105 shadow-lg hover:shadow-xl'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Procesando...
              </div>
            ) : (
              enabledDays > 0 ? `Continuar (${enabledDays} día${enabledDays > 1 ? 's' : ''} configurado${enabledDays > 1 ? 's' : ''})` : 'Configura al menos un día de trabajo'
            )}
          </button>
        </div>

        {/* Back Link */}
        <div className="text-center">
          <Link 
            href="/horarios" 
            className="text-blue-600 hover:underline hover:text-blue-700 transition-colors"
          >
            ← Volver atrás
          </Link>
        </div>

        {/* Add Schedule Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-6 md:p-8 max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">
                  Agregar horarios
                </h3>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Day Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">Seleccionar días</label>
                
                {/* Preset Buttons */}
                <div className="flex space-x-2 mb-4">
                  <button
                    onClick={() => handleSelectPreset('weekdays')}
                    className={`px-3 py-2 text-sm rounded-lg transition-colors ${
                      selectedDays.length === 5 && selectedDays.includes('monday') && selectedDays.includes('friday')
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Lunes a viernes
                  </button>
                  <button
                    onClick={() => handleSelectPreset('all')}
                    className={`px-3 py-2 text-sm rounded-lg transition-colors ${
                      selectedDays.length === 7
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Todos los días
                  </button>
                </div>

                {/* Individual Day Selection */}
                <div className="grid grid-cols-2 gap-2">
                  {schedules.map((day) => (
                    <button
                      key={day.id}
                      onClick={() => handleToggleDaySelection(day.id)}
                      className={`p-3 text-sm rounded-lg transition-colors ${
                        selectedDays.includes(day.id)
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {day.name}
                    </button>
                  ))}
                </div>

                {selectedDays.length > 0 && (
                  <button
                    onClick={handleClearSelection}
                    className="mt-3 text-sm text-blue-600 hover:text-blue-700"
                  >
                    Limpiar selección
                  </button>
                )}
              </div>

              {/* Time Ranges */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-medium text-gray-700">Rangos de horarios</label>
                  <button
                    onClick={addTimeRange}
                    className="px-3 py-1 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    + Agregar rango
                  </button>
                </div>
                
                <div className="space-y-3">
                  {timeRanges.map((range, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-2 flex-1">
                        <input
                          type="time"
                          value={range.startTime}
                          onChange={(e) => updateTimeRange(index, 'startTime', e.target.value)}
                          className="px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-gray-500">-</span>
                        <input
                          type="time"
                          value={range.endTime}
                          onChange={(e) => updateTimeRange(index, 'endTime', e.target.value)}
                          className="px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      
                      {timeRanges.length > 1 && (
                        <button
                          onClick={() => removeTimeRange(index)}
                          className="px-2 py-1 text-sm bg-red-100 text-red-600 rounded hover:bg-red-200 transition-colors"
                        >
                          Eliminar
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleApplySchedule}
                  disabled={selectedDays.length === 0}
                  className={`flex-1 px-4 py-2 rounded-lg transition-colors ${
                    selectedDays.length > 0
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Aplicar horarios
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Floating Chat Button */}
        <div className="fixed bottom-6 right-6 z-50">
          <button className="w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-colors flex items-center justify-center">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
} 