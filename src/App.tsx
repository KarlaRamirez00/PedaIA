import { Brain, Upload, BarChart3, Book, Clock, GraduationCap, Shield, Zap, CheckCircle, Star, TrendingUp, Users } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="bg-white/95 backdrop-blur-sm shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-2.5 rounded-xl">
              <Brain className="w-7 h-7 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
              PedaIA
            </span>
          </div>
          <nav className="hidden md:flex gap-8">
            <a href="#problema" className="text-slate-700 hover:text-blue-600 transition-colors font-medium">
              Problema
            </a>
            <a href="#solucion" className="text-slate-700 hover:text-blue-600 transition-colors font-medium">
              Solución
            </a>
            <a href="#proceso" className="text-slate-700 hover:text-blue-600 transition-colors font-medium">
              Proceso
            </a>
            <a href="#beneficios" className="text-slate-700 hover:text-blue-600 transition-colors font-medium">
              Beneficios
            </a>
          </nav>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-8">
          <Zap className="w-4 h-4" />
          <span>StartUp enfocada en soluciones automatizadas con IA</span>
        </div>

        <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
          ¿Tus profesores tienen problemas<br />
          <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
            para compatibilizar su trabajo?
          </span>
        </h1>

        <p className="text-xl text-slate-600 mb-4 max-w-3xl mx-auto leading-relaxed">
          ¿Ha bajado la calidad de sus clases debido a esto?
        </p>

        <p className="text-lg text-slate-700 mb-10 max-w-3xl mx-auto leading-relaxed">
          PedaIA permite que los docentes carguen sus pruebas y las analiza automáticamente.
          Facilita la revisión, identifica áreas de mejora y ayuda a planificar clases más efectivas.
        </p>

        <a
          href="#demo"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300"
        >
          Prueba PedaIA hoy mismo
          <Star className="w-5 h-5" />
        </a>
      </section>

      <section id="problema" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-slate-100">
            <div className="text-5xl font-bold text-blue-600 mb-3">10+</div>
            <div className="text-slate-700 font-medium mb-2">horas semanales</div>
            <p className="text-sm text-slate-600 leading-relaxed">
              invertidas por docentes en tareas administrativas, generando sobrecarga laboral
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-slate-100">
            <div className="text-5xl font-bold text-blue-600 mb-3">77%</div>
            <div className="text-slate-700 font-medium mb-2">de los docentes</div>
            <p className="text-sm text-slate-600 leading-relaxed">
              reportan sobrecarga laboral que les resta tiempo para planificar clases efectivas
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-slate-100">
            <div className="text-5xl font-bold text-blue-600 mb-3">83%</div>
            <div className="text-slate-700 font-medium mb-2">están interesados</div>
            <p className="text-sm text-slate-600 leading-relaxed">
              en soluciones de IA para educación que mejoren su productividad
            </p>
          </div>
        </div>
      </section>

      <section id="solucion" className="bg-gradient-to-br from-blue-600 to-blue-700 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Nuestra Solución: PedaIA
            </h2>
            <p className="text-xl text-blue-50 max-w-3xl mx-auto leading-relaxed">
              Una herramienta inteligente que transforma la forma en que los docentes
              evalúan y planifican sus clases
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="bg-white/20 p-3 rounded-xl flex-shrink-0">
                  <Upload className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Carga Simple</h3>
                  <p className="text-blue-50 leading-relaxed">
                    Los docentes cargan sus pruebas directamente a la plataforma
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="bg-white/20 p-3 rounded-xl flex-shrink-0">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Análisis Automático</h3>
                  <p className="text-blue-50 leading-relaxed">
                    La IA analiza las respuestas e identifica patrones de aprendizaje
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="bg-white/20 p-3 rounded-xl flex-shrink-0">
                  <Book className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Planificación Inteligente</h3>
                  <p className="text-blue-50 leading-relaxed">
                    Genera recomendaciones y planes de clase personalizados automáticamente
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-6 text-center">
                Resultados del Sistema
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3 bg-white/10 rounded-lg p-4">
                  <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0" />
                  <p className="text-white text-sm">
                    Sistema desarrollado con MAKE y Gemini AI para máxima eficiencia
                  </p>
                </div>
                <div className="flex items-center gap-3 bg-white/10 rounded-lg p-4">
                  <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0" />
                  <p className="text-white text-sm">
                    Automatización completa del flujo de análisis de pruebas
                  </p>
                </div>
                <div className="flex items-center gap-3 bg-white/10 rounded-lg p-4">
                  <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0" />
                  <p className="text-white text-sm">
                    Integración exitosa con Google Drive para gestión de archivos
                  </p>
                </div>
                <div className="flex items-center gap-3 bg-white/10 rounded-lg p-4">
                  <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0" />
                  <p className="text-white text-sm">
                    Resultados organizados y estructurados para fácil interpretación
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="proceso" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            ¿Cómo funciona PedaIA?
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Un proceso simple y automatizado que transforma tu forma de enseñar
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 border border-slate-100">
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 w-14 h-14 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-4 mx-auto">
              1
            </div>
            <Upload className="w-10 h-10 text-blue-600 mx-auto mb-3" />
            <h3 className="font-semibold text-slate-900 mb-2 text-center">Cargar Prueba</h3>
            <p className="text-sm text-slate-600 text-center leading-relaxed">
              Sube las evaluaciones de tus estudiantes
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 border border-slate-100">
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 w-14 h-14 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-4 mx-auto">
              2
            </div>
            <Brain className="w-10 h-10 text-blue-600 mx-auto mb-3" />
            <h3 className="font-semibold text-slate-900 mb-2 text-center">Análisis IA</h3>
            <p className="text-sm text-slate-600 text-center leading-relaxed">
              Gemini analiza automáticamente cada respuesta
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 border border-slate-100">
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 w-14 h-14 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-4 mx-auto">
              3
            </div>
            <Users className="w-10 h-10 text-blue-600 mx-auto mb-3" />
            <h3 className="font-semibold text-slate-900 mb-2 text-center">Obtener Resultados</h3>
            <p className="text-sm text-slate-600 text-center leading-relaxed">
              Descarga datos organizados de cada estudiante
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 border border-slate-100">
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 w-14 h-14 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-4 mx-auto">
              4
            </div>
            <BarChart3 className="w-10 h-10 text-blue-600 mx-auto mb-3" />
            <h3 className="font-semibold text-slate-900 mb-2 text-center">Revisar Análisis</h3>
            <p className="text-sm text-slate-600 text-center leading-relaxed">
              Visualiza calificaciones y áreas de mejora
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 border border-slate-100">
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 w-14 h-14 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-4 mx-auto">
              5
            </div>
            <Book className="w-10 h-10 text-blue-600 mx-auto mb-3" />
            <h3 className="font-semibold text-slate-900 mb-2 text-center">Actualizar Plan</h3>
            <p className="text-sm text-slate-600 text-center leading-relaxed">
              Recibe sugerencias para tu siguiente clase
            </p>
          </div>
        </div>
      </section>

      <section id="beneficios" className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Beneficios Principales
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Ahorro de tiempo y mejora de calidad en el material de estudio
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border-l-4 border-blue-600">
              <Clock className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Ahorro de Tiempo</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                Reduce significativamente las horas invertidas en tareas administrativas
              </p>
              <div className="bg-blue-50 rounded-lg p-3">
                <p className="text-sm text-blue-700 font-medium">
                  Uso extremadamente fácil e intuitivo de la plataforma
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border-l-4 border-blue-600">
              <TrendingUp className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Mejora de Calidad</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                Optimiza el material de estudio con análisis preciso y detallado
              </p>
              <div className="bg-blue-50 rounded-lg p-3">
                <p className="text-sm text-blue-700 font-medium">
                  Implementación de IA de última generación
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border-l-4 border-blue-600">
              <GraduationCap className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Educación Personalizada</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                Identifica áreas de mejora específicas para cada estudiante
              </p>
              <div className="bg-blue-50 rounded-lg p-3">
                <p className="text-sm text-blue-700 font-medium">
                  Análisis individual y recomendaciones precisas
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border-l-4 border-slate-300">
              <BarChart3 className="w-12 h-12 text-slate-700 mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Análisis Profundo</h3>
              <p className="text-slate-600 leading-relaxed">
                Identifica patrones de aprendizaje automáticamente para mejorar estrategias pedagógicas
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border-l-4 border-slate-300">
              <Zap className="w-12 h-12 text-slate-700 mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Tecnología Avanzada</h3>
              <p className="text-slate-600 leading-relaxed">
                Desarrollado con las mejores herramientas y probado rigurosamente con resultados sorprendentes
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border-l-4 border-slate-300">
              <Shield className="w-12 h-12 text-slate-700 mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Seguridad</h3>
              <p className="text-slate-600 leading-relaxed">
                Cumple con normativas de protección de datos estudiantiles y privacidad
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="demo" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-3xl p-12 text-center shadow-2xl">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Transforma tu enseñanza hoy mismo
          </h2>
          <p className="text-xl text-blue-50 mb-8 max-w-2xl mx-auto leading-relaxed">
            Únete a los docentes que ya están ahorrando tiempo y mejorando
            la calidad de sus clases con PedaIA
          </p>
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 bg-white text-blue-700 px-10 py-5 rounded-full text-lg font-bold hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            Prueba PedaIA ahora
            <Star className="w-5 h-5" />
          </a>
          <p className="text-blue-100 mt-6 text-sm">
            Descubre cómo transformar la enseñanza en menos tiempo
          </p>
        </div>
      </section>

      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-2 rounded-lg">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold">PedaIA</span>
          </div>
          <p className="text-slate-400 mb-2">Herramienta de IA para Educación Superior</p>
          <p className="text-slate-500 text-sm">Proyecto académico - Ingeniería en Informática</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
