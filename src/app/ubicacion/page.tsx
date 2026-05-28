'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface Country {
  id: string;
  name: string;
  flag: string;
  provinces: Province[];
}

interface Province {
  id: string;
  name: string;
}

export default function UbicacionPage() {
  const [selectedCountry, setSelectedCountry] = useState<string>('');
  const [selectedProvince, setSelectedProvince] = useState<string>('');
  const [showProvinces, setShowProvinces] = useState(false);
  const router = useRouter();

  const countries: Country[] = [
    {
      id: 'argentina',
      name: 'Argentina',
      flag: '🇦🇷',
      provinces: [
        { id: 'buenos-aires', name: 'Buenos Aires' },
        { id: 'cordoba', name: 'Córdoba' },
        { id: 'santa-fe', name: 'Santa Fe' },
        { id: 'mendoza', name: 'Mendoza' },
        { id: 'tucuman', name: 'Tucumán' },
        { id: 'entre-rios', name: 'Entre Ríos' },
        { id: 'salta', name: 'Salta' },
        { id: 'misiones', name: 'Misiones' },
        { id: 'chaco', name: 'Chaco' },
        { id: 'corrientes', name: 'Corrientes' },
        { id: 'santiago-del-estero', name: 'Santiago del Estero' },
        { id: 'san-juan', name: 'San Juan' },
        { id: 'jujuy', name: 'Jujuy' },
        { id: 'rio-negro', name: 'Río Negro' },
        { id: 'neuquen', name: 'Neuquén' },
        { id: 'formosa', name: 'Formosa' },
        { id: 'chubut', name: 'Chubut' },
        { id: 'san-luis', name: 'San Luis' },
        { id: 'catamarca', name: 'Catamarca' },
        { id: 'la-rioja', name: 'La Rioja' },
        { id: 'la-pampa', name: 'La Pampa' },
        { id: 'santa-cruz', name: 'Santa Cruz' },
        { id: 'tierra-del-fuego', name: 'Tierra del Fuego' }
      ]
    },
    {
      id: 'uruguay',
      name: 'Uruguay',
      flag: '🇺🇾',
      provinces: [
        { id: 'montevideo', name: 'Montevideo' },
        { id: 'canelones', name: 'Canelones' },
        { id: 'maldonado', name: 'Maldonado' },
        { id: 'rocha', name: 'Rocha' },
        { id: 'treinta-y-tres', name: 'Treinta y Tres' },
        { id: 'cerro-largo', name: 'Cerro Largo' },
        { id: 'rivera', name: 'Rivera' },
        { id: 'artigas', name: 'Artigas' },
        { id: 'salto', name: 'Salto' },
        { id: 'paysandu', name: 'Paysandú' },
        { id: 'rio-negro', name: 'Río Negro' },
        { id: 'soriano', name: 'Soriano' },
        { id: 'colonia', name: 'Colonia' },
        { id: 'san-jose', name: 'San José' },
        { id: 'flores', name: 'Flores' },
        { id: 'florida', name: 'Florida' },
        { id: 'lavalleja', name: 'Lavalleja' },
        { id: 'durazno', name: 'Durazno' },
        { id: 'tacuarembo', name: 'Tacuarembó' }
      ]
    },
    {
      id: 'chile',
      name: 'Chile',
      flag: '🇨🇱',
      provinces: [
        { id: 'santiago', name: 'Santiago' },
        { id: 'valparaiso', name: 'Valparaíso' },
        { id: 'concepcion', name: 'Concepción' },
        { id: 'la-serena', name: 'La Serena' },
        { id: 'antofagasta', name: 'Antofagasta' },
        { id: 'temuco', name: 'Temuco' },
        { id: 'arica', name: 'Arica' },
        { id: 'punta-arenas', name: 'Punta Arenas' }
      ]
    },
    {
      id: 'mexico',
      name: 'México',
      flag: '🇲🇽',
      provinces: [
        { id: 'ciudad-mexico', name: 'Ciudad de México' },
        { id: 'jalisco', name: 'Jalisco' },
        { id: 'nuevo-leon', name: 'Nuevo León' },
        { id: 'baja-california', name: 'Baja California' },
        { id: 'guerrero', name: 'Guerrero' },
        { id: 'puebla', name: 'Puebla' },
        { id: 'chihuahua', name: 'Chihuahua' },
        { id: 'sonora', name: 'Sonora' },
        { id: 'tamaulipas', name: 'Tamaulipas' },
        { id: 'coahuila', name: 'Coahuila' },
        { id: 'sinaloa', name: 'Sinaloa' },
        { id: 'durango', name: 'Durango' },
        { id: 'san-luis-potosi', name: 'San Luis Potosí' },
        { id: 'zacatecas', name: 'Zacatecas' },
        { id: 'oaxaca', name: 'Oaxaca' },
        { id: 'chiapas', name: 'Chiapas' },
        { id: 'veracruz', name: 'Veracruz' },
        { id: 'guanajuato', name: 'Guanajuato' },
        { id: 'queretaro', name: 'Querétaro' },
        { id: 'hidalgo', name: 'Hidalgo' },
        { id: 'morelos', name: 'Morelos' },
        { id: 'michoacan', name: 'Michoacán' },
        { id: 'colima', name: 'Colima' },
        { id: 'aguascalientes', name: 'Aguascalientes' },
        { id: 'nayarit', name: 'Nayarit' },
        { id: 'tabasco', name: 'Tabasco' },
        { id: 'campeche', name: 'Campeche' },
        { id: 'yucatan', name: 'Yucatán' },
        { id: 'quintana-roo', name: 'Quintana Roo' },
        { id: 'tlaxcala', name: 'Tlaxcala' },
        { id: 'baja-california-sur', name: 'Baja California Sur' }
      ]
    },
    {
      id: 'colombia',
      name: 'Colombia',
      flag: '🇨🇴',
      provinces: [
        { id: 'bogota', name: 'Bogotá D.C.' },
        { id: 'antioquia', name: 'Antioquia' },
        { id: 'valle-del-cauca', name: 'Valle del Cauca' },
        { id: 'cundinamarca', name: 'Cundinamarca' },
        { id: 'atlantico', name: 'Atlántico' },
        { id: 'santander', name: 'Santander' },
        { id: 'bolivar', name: 'Bolívar' },
        { id: 'boyaca', name: 'Boyacá' },
        { id: 'norte-de-santander', name: 'Norte de Santander' },
        { id: 'magdalena', name: 'Magdalena' },
        { id: 'cesar', name: 'Cesar' },
        { id: 'tolima', name: 'Tolima' },
        { id: 'caldas', name: 'Caldas' },
        { id: 'risaralda', name: 'Risaralda' },
        { id: 'quindio', name: 'Quindío' },
        { id: 'cauca', name: 'Cauca' },
        { id: 'narino', name: 'Nariño' },
        { id: 'huila', name: 'Huila' },
        { id: 'caqueta', name: 'Caquetá' },
        { id: 'putumayo', name: 'Putumayo' },
        { id: 'amazonas', name: 'Amazonas' },
        { id: 'guainia', name: 'Guainía' },
        { id: 'vaupes', name: 'Vaupés' },
        { id: 'vichada', name: 'Vichada' },
        { id: 'guaviare', name: 'Guaviare' },
        { id: 'arauca', name: 'Arauca' },
        { id: 'casanare', name: 'Casanare' },
        { id: 'meta', name: 'Meta' },
        { id: 'choco', name: 'Chocó' },
        { id: 'cordoba', name: 'Córdoba' },
        { id: 'sucre', name: 'Sucre' },
        { id: 'la-guajira', name: 'La Guajira' }
      ]
    },
    {
      id: 'peru',
      name: 'Perú',
      flag: '🇵🇪',
      provinces: [
        { id: 'lima', name: 'Lima' },
        { id: 'arequipa', name: 'Arequipa' },
        { id: 'la-libertad', name: 'La Libertad' },
        { id: 'piura', name: 'Piura' },
        { id: 'lambayeque', name: 'Lambayeque' },
        { id: 'cajamarca', name: 'Cajamarca' },
        { id: 'junin', name: 'Junín' },
        { id: 'cusco', name: 'Cusco' },
        { id: 'puno', name: 'Puno' },
        { id: 'ancash', name: 'Ancash' },
        { id: 'ayacucho', name: 'Ayacucho' },
        { id: 'ica', name: 'Ica' },
        { id: 'tacna', name: 'Tacna' },
        { id: 'moquegua', name: 'Moquegua' },
        { id: 'huancavelica', name: 'Huancavelica' },
        { id: 'apurimac', name: 'Apurímac' },
        { id: 'huánuco', name: 'Huánuco' },
        { id: 'ucayali', name: 'Ucayali' },
        { id: 'madre-de-dios', name: 'Madre de Dios' },
        { id: 'loreto', name: 'Loreto' },
        { id: 'amazonas', name: 'Amazonas' },
        { id: 'san-martin', name: 'San Martín' },
        { id: 'tumbes', name: 'Tumbes' },
        { id: 'callao', name: 'Callao' }
      ]
    },
    {
      id: 'ecuador',
      name: 'Ecuador',
      flag: '🇪🇨',
      provinces: [
        { id: 'guayas', name: 'Guayas' },
        { id: 'pichincha', name: 'Pichincha' },
        { id: 'manabi', name: 'Manabí' },
        { id: 'azuay', name: 'Azuay' },
        { id: 'el-oro', name: 'El Oro' },
        { id: 'los-rios', name: 'Los Ríos' },
        { id: 'tungurahua', name: 'Tungurahua' },
        { id: 'chimborazo', name: 'Chimborazo' },
        { id: 'loja', name: 'Loja' },
        { id: 'imbabura', name: 'Imbabura' },
        { id: 'cotopaxi', name: 'Cotopaxi' },
        { id: 'esmeraldas', name: 'Esmeraldas' },
        { id: 'bolivar', name: 'Bolívar' },
        { id: 'canar', name: 'Cañar' },
        { id: 'santo-domingo', name: 'Santo Domingo' },
        { id: 'pastaza', name: 'Pastaza' },
        { id: 'morona-santiago', name: 'Morona Santiago' },
        { id: 'napo', name: 'Napo' },
        { id: 'orellana', name: 'Orellana' },
        { id: 'sucumbios', name: 'Sucumbíos' },
        { id: 'carchi', name: 'Carchi' },
        { id: 'zamora-chinchipe', name: 'Zamora Chinchipe' },
        { id: 'galapagos', name: 'Galápagos' }
      ]
    },
    {
      id: 'venezuela',
      name: 'Venezuela',
      flag: '🇻🇪',
      provinces: [
        { id: 'miranda', name: 'Miranda' },
        { id: 'zulia', name: 'Zulia' },
        { id: 'carabobo', name: 'Carabobo' },
        { id: 'aragua', name: 'Aragua' },
        { id: 'anzoategui', name: 'Anzoátegui' },
        { id: 'bolivar', name: 'Bolívar' },
        { id: 'sucre', name: 'Sucre' },
        { id: 'monagas', name: 'Monagas' },
        { id: 'tachira', name: 'Táchira' },
        { id: 'merida', name: 'Mérida' },
        { id: 'trujillo', name: 'Trujillo' },
        { id: 'barinas', name: 'Barinas' },
        { id: 'guarico', name: 'Guárico' },
        { id: 'cojedes', name: 'Cojedes' },
        { id: 'portuguesa', name: 'Portuguesa' },
        { id: 'lara', name: 'Lara' },
        { id: 'yaracuy', name: 'Yaracuy' },
        { id: 'falcon', name: 'Falcón' },
        { id: 'delta-amacuro', name: 'Delta Amacuro' },
        { id: 'amazonas', name: 'Amazonas' },
        { id: 'apure', name: 'Apure' },
        { id: 'distrito-capital', name: 'Distrito Capital' },
        { id: 'vargas', name: 'Vargas' }
      ]
    },
    {
      id: 'brasil',
      name: 'Brasil',
      flag: '🇧🇷',
      provinces: [
        { id: 'sao-paulo', name: 'São Paulo' },
        { id: 'minas-gerais', name: 'Minas Gerais' },
        { id: 'rio-de-janeiro', name: 'Rio de Janeiro' },
        { id: 'bahia', name: 'Bahia' },
        { id: 'parana', name: 'Paraná' },
        { id: 'rio-grande-do-sul', name: 'Rio Grande do Sul' },
        { id: 'pernambuco', name: 'Pernambuco' },
        { id: 'ceara', name: 'Ceará' },
        { id: 'pará', name: 'Pará' },
        { id: 'santa-catarina', name: 'Santa Catarina' },
        { id: 'goias', name: 'Goiás' },
        { id: 'maranhao', name: 'Maranhão' },
        { id: 'espirito-santo', name: 'Espírito Santo' },
        { id: 'paraiba', name: 'Paraíba' },
        { id: 'amazonas', name: 'Amazonas' },
        { id: 'mato-grosso', name: 'Mato Grosso' },
        { id: 'rio-grande-do-norte', name: 'Rio Grande do Norte' },
        { id: 'alagoas', name: 'Alagoas' },
        { id: 'piaui', name: 'Piauí' },
        { id: 'distrito-federal', name: 'Distrito Federal' },
        { id: 'mato-grosso-do-sul', name: 'Mato Grosso do Sul' },
        { id: 'sergipe', name: 'Sergipe' },
        { id: 'rondonia', name: 'Rondônia' },
        { id: 'tocantins', name: 'Tocantins' },
        { id: 'acre', name: 'Acre' },
        { id: 'amapa', name: 'Amapá' },
        { id: 'roraima', name: 'Roraima' }
      ]
    },
    {
      id: 'paraguay',
      name: 'Paraguay',
      flag: '🇵🇾',
      provinces: [
        { id: 'central', name: 'Central' },
        { id: 'alto-parana', name: 'Alto Paraná' },
        { id: 'caaguazu', name: 'Caaguazú' },
        { id: 'san-pedro', name: 'San Pedro' },
        { id: 'itapua', name: 'Itapúa' },
        { id: 'caazapa', name: 'Caazapá' },
        { id: 'guaira', name: 'Guairá' },
        { id: 'cordillera', name: 'Cordillera' },
        { id: 'paraguari', name: 'Paraguarí' },
        { id: 'concepcion', name: 'Concepción' },
        { id: 'amambay', name: 'Amambay' },
        { id: 'canindeyu', name: 'Canindeyú' },
        { id: 'presidente-hayes', name: 'Presidente Hayes' },
        { id: 'boqueron', name: 'Boquerón' },
        { id: 'alto-paraguay', name: 'Alto Paraguay' },
        { id: 'neembucu', name: 'Ñeembucú' },
        { id: 'misiones', name: 'Misiones' }
      ]
    },
    {
      id: 'bolivia',
      name: 'Bolivia',
      flag: '🇧🇴',
      provinces: [
        { id: 'la-paz', name: 'La Paz' },
        { id: 'santa-cruz', name: 'Santa Cruz' },
        { id: 'cochabamba', name: 'Cochabamba' },
        { id: 'potosi', name: 'Potosí' },
        { id: 'oruro', name: 'Oruro' },
        { id: 'chuquisaca', name: 'Chuquisaca' },
        { id: 'tarija', name: 'Tarija' },
        { id: 'beni', name: 'Beni' },
        { id: 'pando', name: 'Pando' }
      ]
    }
  ];

  const handleCountrySelect = (countryId: string) => {
    setSelectedCountry(countryId);
    setSelectedProvince('');
    setShowProvinces(true);
  };

  const handleProvinceSelect = (provinceId: string) => {
    setSelectedProvince(provinceId);
  };

  const handleContinue = () => {
    if (selectedCountry && selectedProvince) {
      // TODO: Guardar ubicación seleccionada
      console.log('Ubicación seleccionada:', { country: selectedCountry, province: selectedProvince });
      
      // Redirigir a la página de teléfono
      router.push('/telefono');
    }
  };

  const selectedCountryData = countries.find(c => c.id === selectedCountry);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <Link href="/" className="inline-block mb-6">
            <div className="flex items-center justify-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">T</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">turnero</span>
            </div>
          </Link>
          
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 md:mb-4">
            ¿Dónde te encuentras? <span className="inline-block">🌍</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Selecciona tu país y provincia para personalizar tu experiencia
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {/* Countries Selection */}
          <div className="bg-white rounded-xl md:rounded-2xl p-6 md:p-8 shadow-lg border border-gray-100">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6">
              País
            </h2>
            <div className="space-y-3">
              {countries.map((country) => (
                <div
                  key={country.id}
                  onClick={() => handleCountrySelect(country.id)}
                  className={`flex items-center space-x-4 p-4 rounded-lg cursor-pointer transition-all duration-200 ${
                    selectedCountry === country.id
                      ? 'bg-blue-50 border-2 border-blue-500'
                      : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                  }`}
                >
                  <span className="text-2xl md:text-3xl">{country.flag}</span>
                  <span className="text-lg md:text-xl font-semibold text-gray-900">
                    {country.name}
                  </span>
                  {selectedCountry === country.id && (
                    <div className="ml-auto w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Provinces Selection */}
          <div className="bg-white rounded-xl md:rounded-2xl p-6 md:p-8 shadow-lg border border-gray-100">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6">
              Provincia
            </h2>
            {showProvinces && selectedCountryData ? (
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {selectedCountryData.provinces.map((province) => (
                  <div
                    key={province.id}
                    onClick={() => handleProvinceSelect(province.id)}
                    className={`p-3 md:p-4 rounded-lg cursor-pointer transition-all duration-200 ${
                      selectedProvince === province.id
                        ? 'bg-blue-50 border-2 border-blue-500'
                        : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-base md:text-lg font-medium text-gray-900">
                        {province.name}
                      </span>
                      {selectedProvince === province.id && (
                        <div className="w-5 h-5 md:w-6 md:h-6 bg-blue-500 rounded-full flex items-center justify-center">
                          <svg className="w-3 h-3 md:w-4 md:h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="text-4xl mb-4">🗺️</div>
                <p className="text-gray-500">
                  Selecciona un país para ver las provincias disponibles
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Selection Summary */}
        {selectedCountry && selectedProvince && (
          <div className="mt-6 md:mt-8 bg-blue-50 rounded-xl p-4 md:p-6 border border-blue-200">
            <div className="flex items-center justify-center space-x-4">
              <span className="text-2xl">
                {selectedCountryData?.flag}
              </span>
              <div className="text-center">
                <p className="text-sm text-gray-600">Ubicación seleccionada:</p>
                <p className="font-semibold text-gray-900">
                  {selectedCountryData?.name} - {selectedCountryData?.provinces.find(p => p.id === selectedProvince)?.name}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Continue Button */}
        <div className="text-center mt-8 md:mt-12">
          <button
            onClick={handleContinue}
            disabled={!selectedCountry || !selectedProvince}
            className={`px-8 md:px-12 py-3 md:py-4 rounded-xl text-lg md:text-xl font-semibold transition-all duration-300 transform ${
              selectedCountry && selectedProvince
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 hover:scale-105 shadow-lg hover:shadow-xl'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {selectedCountry && selectedProvince ? 'Continuar' : 'Selecciona país y provincia'}
          </button>
        </div>

        {/* Back Link */}
        <div className="text-center mt-6 md:mt-8">
          <Link 
            href="/tipo-negocio" 
            className="text-blue-600 hover:underline hover:text-blue-700 transition-colors"
          >
            ← Volver atrás
          </Link>
        </div>
      </div>
    </div>
  );
} 