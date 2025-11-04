# 🤖 Connie - Asistente Virtual EHS para Conexus

## 📋 Descripción General

Connie es una asistente virtual especializada en:
- **Seguridad Industrial**
- **Salud Ocupacional**
- **Medio Ambiente**
- **Prevención de Riesgos**
- **Protección Civil**

Esta plataforma permite a las empresas realizar análisis de riesgos, obtener recomendaciones de soluciones y conectar con proveedores especializados.

---

## 🏗️ Arquitectura de Componentes

### Componentes Principales

#### 1. `diagnostic-form.tsx`
Formulario interactivo de dos pasos para recopilar:
- **Paso 1:** Perfil empresarial (nombre, industria, ubicación, empleados, procesos críticos)
- **Paso 2:** Identificación de peligros por categorías:
  - Químicos
  - Físicos
  - Biológicos
  - Ergonómicos
  - Psicosociales

**Props:**
- `onSubmit: (data: DiagnosticData) => void` - Callback al completar el formulario
- `isLoading?: boolean` - Estado de carga

#### 2. `risk-matrix.tsx`
Visualización de matriz de riesgos 5×5 con:
- Cards de resumen (críticos, medio-alto, moderados, bajos)
- Tabla completa con todos los riesgos analizados
- Leyenda de colores y cálculos
- Proveedores sugeridos por riesgo

**Props:**
- `risks: RiskAnalysis[]` - Array de riesgos analizados
- `companyName?: string` - Nombre de la empresa

**Estructura de RiskAnalysis:**
```typescript
{
  procesoCritico: string
  riesgoIdentificado: string
  probabilidad: number // 1-5
  exposicion: number // 1-5
  consecuencia: number // 1-5
  riskScore: number // 1-25 (normalizado)
  nivel: 'Bajo' | 'Moderado' | 'Medio-Alto' | 'Crítico'
  controlesSugeridos: string[]
  proveedores?: Array<{nombre, contacto, ubicacion}>
}
```

**Cálculo de Risk Score:**
- Risk Score Bruto = Probabilidad × Exposición × Consecuencia (1-125)
- Risk Score Normalizado = Bruto / 5 (1-25)
- Niveles:
  - 1-8: Bajo 🟢
  - 9-12: Moderado 🟡
  - 13-18: Medio-Alto 🟠
  - 19-25: Crítico 🔴

#### 3. `provider-cards.tsx`
Cards visuales de proveedores con:
- Filtros por ubicación y tipo de solución
- Información completa del proveedor
- Certificaciones y riesgos cubiertos
- Botones de contacto (WhatsApp, Email, Sitio web)

**Props:**
- `providers: Provider[]` - Lista de proveedores
- `riskType?: string` - Tipo de riesgo (para contexto)

#### 4. `action-plan.tsx`
Plan de acción priorizado con:
- Tabla de acciones con jerarquía de controles
- Opciones de descarga PDF
- Envío por correo electrónico
- Agendamiento de recordatorios
- Solicitud de asesoría humana

**Props:**
- `actions: ActionItem[]` - Lista de acciones
- `companyName?: string` - Nombre de la empresa
- `onGenerateReport?: () => void` - Callback para generar PDF
- `onSendEmail?: (email: string) => void` - Callback para enviar email
- `onScheduleReminder?: (date: string) => void` - Callback para agendar

#### 5. `connie-section.tsx`
Componente orquestador que renderiza el componente apropiado según el tipo:
- `diagnostic` - Muestra el formulario
- `risk-matrix` - Muestra la matriz de riesgos
- `providers` - Muestra las cards de proveedores
- `action-plan` - Muestra el plan de acción

---

## 🛠️ Herramientas (Tools) de la IA

### 1. `showDiagnosticForm`
Muestra el formulario de diagnóstico al inicio del flujo.

**Cuándo usar:** Después de la bienvenida, cuando el usuario acepta comenzar.

**Parámetros:**
- `message?: string` - Mensaje opcional de introducción

### 2. `showRiskMatrix`
Muestra la matriz de riesgos 5×5 calculada.

**Cuándo usar:** Después de procesar los datos del diagnóstico.

**Parámetros:**
- `companyName: string`
- `risks: RiskAnalysis[]`

**Importante:** Calcula el Risk Score normalizado antes de llamar a esta herramienta.

### 3. `showProviders`
Muestra cards de proveedores filtrados por riesgo.

**Cuándo usar:** Después de mostrar la matriz de riesgos.

**Parámetros:**
- `riskType?: string`
- `providers: Provider[]`

### 4. `showActionPlan`
Muestra el plan de acción priorizado.

**Cuándo usar:** Como paso final del análisis.

**Parámetros:**
- `companyName: string`
- `actions: ActionItem[]`

---

## 📊 Flujo de Trabajo Recomendado

```
1. Usuario inicia conversación
   ↓
2. Connie saluda y explica su propósito
   ↓
3. [TOOL] showDiagnosticForm
   ↓
4. Usuario completa formulario
   ↓
5. Connie procesa datos y calcula riesgos
   ↓
6. [TOOL] showRiskMatrix
   ↓
7. Connie explica riesgos y soluciones
   ↓
8. [TOOL] showProviders
   ↓
9. Connie resume y propone plan de acción
   ↓
10. [TOOL] showActionPlan
```

---

## 🎨 Jerarquía de Controles

Siempre seguir este orden (de más a menos efectivo):

1. **Eliminar** - Remover completamente el peligro
2. **Sustituir** - Reemplazar por alternativa menos peligrosa
3. **Controles de Ingeniería** - Aislar personas del peligro
4. **Controles Administrativos** - Cambiar forma de trabajo
5. **EPP** - Equipo de Protección Personal (último recurso)

---

## 📚 Datos de Ejemplo

### Proveedores de Muestra
El archivo `lib/data/sample-providers.ts` contiene 10 proveedores de ejemplo que cubren:
- EPP (Equipos de Protección Personal)
- Capacitación
- Consultoría
- Ingeniería
- Equipos especializados

**Funciones helper disponibles:**
- `getProvidersByRisk(riskType: string)`
- `getProvidersBySolutionType(solutionType: string)`
- `getProvidersByLocation(estado: string)`

---

## 🚀 Cómo Usar

### Para Desarrolladores

1. **Instalar dependencias:**
```bash
npm install
```

2. **Configurar variables de entorno:**
Crea un archivo `.env.local` con:
```env
ANTHROPIC_API_KEY=tu_api_key
# o
OPENAI_API_KEY=tu_api_key
```

3. **Iniciar en desarrollo:**
```bash
npm run dev
```

4. **Acceder a la aplicación:**
```
http://localhost:3000
```

### Para Usuarios

1. Inicia una conversación con Connie
2. Completa el formulario de diagnóstico
3. Revisa el análisis de riesgos
4. Explora proveedores sugeridos
5. Descarga tu plan de acción

---

## 🔄 Integración con Base de Datos

En producción, reemplaza los datos de ejemplo (`sample-providers.ts`) con consultas a tu base de datos real.

**Puntos de integración:**
- `lib/agents/tools/connie-tools.tsx` - Herramientas de la IA
- Consultas en tiempo real durante la ejecución de tools
- API endpoints para CRUD de proveedores

---

## 📖 Normativas Aplicables

Connie considera las siguientes normativas:

**México:**
- NOM-030-STPS-2009: Servicios preventivos
- NOM-019-STPS-2011: Comisiones de seguridad
- NOM-035-STPS-2018: Riesgos psicosociales
- NOM-036-STPS-2018: Ergonomía
- Otras NOMs específicas por industria

**Internacionales:**
- ISO 45001:2018 - Sistemas de gestión de SST
- ISO 31000 - Gestión de riesgos
- ISO 14001:2015 - Gestión ambiental
- OSHA, HSE, EPA (referencias comparativas)

---

## 🐛 Resolución de Problemas

### La IA no muestra los formularios
- Verifica que las herramientas estén registradas en `lib/agents/tools/index.tsx`
- Revisa el system prompt en `app/actions.tsx`

### Los proveedores no aparecen
- Verifica que el import de `sample-providers.ts` esté correcto
- Asegúrate de pasar el array correcto a `showProviders`

### Errores de cálculo en Risk Score
- Verifica que estés dividiendo entre 5 para normalizar (1-125 → 1-25)
- Confirma que los valores de entrada sean 1-5

---

## 📝 Licencia

Apache 2.0 (heredado del proyecto Morphic base)

---

## 🤝 Contribuciones

Para contribuir:
1. Fork el repositorio
2. Crea una rama con tu feature
3. Haz commit de tus cambios
4. Crea un Pull Request

---

## 📞 Soporte

Para soporte técnico o consultas sobre Connie:
- Email: soporte@conexus.mx
- Documentación: [docs.conexus.mx](https://docs.conexus.mx)

---

**Desarrollado con ❤️ para Conexus**

