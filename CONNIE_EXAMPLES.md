# 🎯 Ejemplos de Uso de Connie

Este documento contiene ejemplos de conversaciones e interacciones con Connie para testing y referencia.

---

## 📝 Ejemplo 1: Flujo Completo - Empresa de Manufactura

### Conversación

**Usuario:** "Hola, necesito ayuda con el análisis de riesgos de mi empresa"

**Connie:** 
```
Hola, soy Connie, tu asesora virtual en gestión de riesgos industriales y ambientales de Conexus. 

Me especializo en:
• Seguridad industrial
• Salud ocupacional  
• Medio ambiente
• Prevención de riesgos
• Protección civil

¿Te gustaría comenzar con un diagnóstico completo de tu empresa para identificar riesgos y sugerirte soluciones efectivas?
```

**Usuario:** "Sí, por favor"

**Connie:**
```
Perfecto. Para realizar un análisis preciso, necesito conocer algunos datos de tu empresa y los riesgos a los que están expuestos tus colaboradores.

[LLAMA A showDiagnosticForm]
```

### Usuario Completa el Formulario

**Datos ingresados:**
- Nombre: Industrias ABC S.A. de C.V.
- Sector: Manufactura metalmecánica
- Ubicación: Monterrey, N.L.
- Empleados: 75
- Procesos críticos: Soldadura, corte con plasma, pintura industrial, operación de montacargas
- Riesgos seleccionados:
  - Químicos: Inhalación, Contacto con la piel
  - Físicos: Ruido, Radiación, Estrés térmico
  - Ergonómicos: Repetición, Malas posturas
  - Psicosociales: Carga de trabajo

### Connie Procesa y Responde

**Connie:**
```
Gracias por la información detallada. He analizado los procesos y riesgos de Industrias ABC S.A. de C.V.

Basado en tu actividad de manufactura metalmecánica con soldadura, corte y pintura, he identificado 5 riesgos críticos que requieren atención inmediata:

1. **Soldadura** - Exposición a humos metálicos y radiación UV
2. **Corte con plasma** - Ruido excesivo y material particulado
3. **Pintura industrial** - Inhalación de solventes y VOCs
4. **Operación repetitiva** - Riesgos ergonómicos por movimientos repetitivos
5. **Carga de trabajo** - Turnos extendidos generando fatiga

Ahora te mostraré la matriz de riesgos completa con el análisis 5×5:

[LLAMA A showRiskMatrix]
```

### Datos del Tool showRiskMatrix

```json
{
  "companyName": "Industrias ABC S.A. de C.V.",
  "risks": [
    {
      "procesoCritico": "Soldadura",
      "riesgoIdentificado": "Exposición a humos metálicos y gases",
      "probabilidad": 5,
      "exposicion": 4,
      "consecuencia": 4,
      "riskScore": 16,
      "nivel": "Medio-Alto",
      "controlesSugeridos": [
        "Extracción localizada (brazo extractor)",
        "Mascarillas P100 con filtros para humos metálicos",
        "Rotación de personal en áreas de soldadura",
        "Monitoreo periódico de calidad del aire"
      ],
      "proveedores": [
        {"nombre": "AirSafe MX", "contacto": "+52 81 2345 6789", "ubicacion": "Monterrey, N.L."},
        {"nombre": "Ventilación Industrial del Norte", "contacto": "+52 844 555 6666", "ubicacion": "Saltillo, Coah."}
      ]
    },
    {
      "procesoCritico": "Corte con plasma",
      "riesgoIdentificado": "Ruido > 85 dB y material particulado",
      "probabilidad": 4,
      "exposicion": 4,
      "consecuencia": 4,
      "riskScore": 12.8,
      "nivel": "Moderado",
      "controlesSugeridos": [
        "Cabinas acústicas para equipos de corte",
        "Protección auditiva tipo copa clase A",
        "Programa de conservación auditiva",
        "Barreras acústicas móviles"
      ],
      "proveedores": [
        {"nombre": "SafeSound LATAM", "contacto": "+52 55 7890 1234", "ubicacion": "CDMX"}
      ]
    },
    {
      "procesoCritico": "Pintura industrial",
      "riesgoIdentificado": "Inhalación de solventes y VOCs",
      "probabilidad": 5,
      "exposicion": 5,
      "consecuencia": 5,
      "riskScore": 25,
      "nivel": "Crítico",
      "controlesSugeridos": [
        "Cabina de pintura con extracción y filtración",
        "Sustituir por pinturas base agua cuando sea posible",
        "Respiradores de línea de aire",
        "Monitoreo continuo de VOCs",
        "Rotación estricta de personal"
      ],
      "proveedores": [
        {"nombre": "Green Spray Solutions", "contacto": "+52 33 4567 8901", "ubicacion": "Guadalajara, Jal."},
        {"nombre": "AirSafe MX", "contacto": "+52 81 2345 6789", "ubicacion": "Monterrey, N.L."}
      ]
    },
    {
      "procesoCritico": "Operación repetitiva",
      "riesgoIdentificado": "Movimientos repetitivos y posturas forzadas",
      "probabilidad": 4,
      "exposicion": 5,
      "consecuencia": 3,
      "riskScore": 12,
      "nivel": "Moderado",
      "controlesSugeridos": [
        "Rediseño ergonómico de estaciones de trabajo",
        "Rotación de tareas cada 2 horas",
        "Pausas activas cada 45 minutos",
        "Capacitación en mecánica corporal"
      ],
      "proveedores": [
        {"nombre": "ErgoLine México", "contacto": "+52 442 234 5678", "ubicacion": "Querétaro, Qro."}
      ]
    },
    {
      "procesoCritico": "Turnos extendidos",
      "riesgoIdentificado": "Fatiga y estrés laboral",
      "probabilidad": 3,
      "exposicion": 4,
      "consecuencia": 3,
      "riskScore": 7.2,
      "nivel": "Bajo",
      "controlesSugeridos": [
        "Evaluación NOM-035-STPS-2018",
        "Programa de gestión de fatiga",
        "Implementar descansos programados",
        "Apoyo psicológico y línea de ayuda"
      ],
      "proveedores": [
        {"nombre": "HumanTools", "contacto": "+52 55 2345 6789", "ubicacion": "CDMX"}
      ]
    }
  ]
}
```

### Connie Continúa

**Connie:**
```
Como puedes ver, tu mayor riesgo es la **pintura industrial** (Score: 25 - Crítico 🔴), seguido de la **soldadura** (Score: 16 - Medio-Alto 🟠).

Estos riesgos requieren acción inmediata. Te he sugerido controles siguiendo la jerarquía de efectividad: primero controles de ingeniería (cabinas, extracción), luego administrativos (rotación), y finalmente EPP.

Ahora te mostraré proveedores especializados que pueden ayudarte a implementar estas soluciones:

[LLAMA A showProviders]
```

### Datos del Tool showProviders

```json
{
  "riskType": "Químicos - Pintura y Soldadura",
  "providers": [
    {
      "id": "prov-001",
      "nombre": "Ing. Carlos Rodríguez",
      "empresa": "AirSafe MX",
      "ciudad": "Monterrey",
      "estado": "Nuevo León",
      "pais": "México",
      "solucion": "Equipos de protección respiratoria, mascarillas industriales P100",
      "tipoSolucion": "EPP",
      "riesgoQueCubre": ["Inhalación", "Exposición a gases y vapores", "Químicos"],
      "industrias": ["Manufactura", "Soldadura", "Pintura industrial"],
      "contacto": {
        "telefono": "+52 81 2345 6789",
        "email": "contacto@airsafemx.com",
        "whatsapp": "+528112345678"
      },
      "certificaciones": ["ISO 9001", "ANSI Z87.1"]
    },
    {
      "id": "prov-003",
      "nombre": "Ing. Roberto Méndez",
      "empresa": "Green Spray Solutions",
      "ciudad": "Guadalajara",
      "estado": "Jalisco",
      "pais": "México",
      "solucion": "Cabinas ventiladas para pintura, uso de pinturas acuosas",
      "tipoSolucion": "Ingeniería",
      "riesgoQueCubre": ["Emisión de VOCs y solventes", "Inhalación", "Químicos"],
      "industrias": ["Pintura industrial", "Manufactura"],
      "contacto": {
        "telefono": "+52 33 4567 8901",
        "email": "contacto@greenspray.com.mx",
        "whatsapp": "+523345678901"
      },
      "certificaciones": ["ISO 14001", "EPA"]
    },
    {
      "id": "prov-008",
      "nombre": "Ing. Miguel Ángel Soto",
      "empresa": "Ventilación Industrial del Norte",
      "ciudad": "Saltillo",
      "estado": "Coahuila",
      "pais": "México",
      "solucion": "Sistemas de extracción localizada, ventilación general",
      "tipoSolucion": "Ingeniería",
      "riesgoQueCubre": ["Inhalación", "Químicos", "Gases y vapores"],
      "industrias": ["Soldadura", "Pintura"],
      "contacto": {
        "telefono": "+52 844 555 6666",
        "email": "info@vindelnorte.com",
        "whatsapp": "+528445556666"
      },
      "certificaciones": ["ASHRAE", "NOM-025-STPS"]
    }
  ]
}
```

### Connie Continúa

**Connie:**
```
He seleccionado 3 proveedores especializados para tus riesgos más críticos. Puedes filtrarlos por ubicación o tipo de solución, y conectar directamente con ellos mediante WhatsApp o correo.

**Recomendaciones prioritarias:**
1. **Green Spray Solutions** - Para cabina de pintura (control de ingeniería - más efectivo)
2. **Ventilación Industrial del Norte** - Para extracción en soldadura
3. **AirSafe MX** - Para EPP respiratorio (complemento)

¿Te gustaría que genere un plan de acción completo con pasos específicos, plazos y responsables?
```

**Usuario:** "Sí, por favor"

**Connie:**
```
Perfecto. He preparado un plan de acción priorizado con 8 acciones clave:

[LLAMA A showActionPlan]
```

### Datos del Tool showActionPlan

```json
{
  "companyName": "Industrias ABC S.A. de C.V.",
  "actions": [
    {
      "id": "act-001",
      "accion": "Instalación de cabina de pintura con sistema de extracción y filtración",
      "responsable": "Gerente de Producción",
      "plazo": "2 meses",
      "prioridad": "Crítica",
      "riesgoRelacionado": "Inhalación de solventes y VOCs (Pintura)",
      "verificacion": "Monitoreo de VOCs < 50 ppm y cumplimiento NOM-010-STPS",
      "status": "Pendiente"
    },
    {
      "id": "act-002",
      "accion": "Implementar sistema de extracción localizada en área de soldadura (brazos extractores)",
      "responsable": "Jefe de Mantenimiento",
      "plazo": "1.5 meses",
      "prioridad": "Alta",
      "riesgoRelacionado": "Exposición a humos metálicos (Soldadura)",
      "verificacion": "Muestreo de partículas < límites NOM-010-STPS",
      "status": "Pendiente"
    },
    {
      "id": "act-003",
      "accion": "Evaluar sustitución de pinturas base solvente por base agua",
      "responsable": "Gerente de Calidad",
      "plazo": "3 semanas",
      "prioridad": "Alta",
      "riesgoRelacionado": "Inhalación de solventes (Pintura)",
      "verificacion": "Pruebas de acabado y cumplimiento de especificaciones",
      "status": "Pendiente"
    },
    {
      "id": "act-004",
      "accion": "Adquisición e implementación de EPP respiratorio P100 para soldadores y pintores",
      "responsable": "Coordinador de Seguridad",
      "plazo": "2 semanas",
      "prioridad": "Crítica",
      "riesgoRelacionado": "Múltiples riesgos químicos",
      "verificacion": "100% de uso observado y pruebas de ajuste",
      "status": "Pendiente"
    },
    {
      "id": "act-005",
      "accion": "Instalación de barreras acústicas en área de corte con plasma",
      "responsable": "Jefe de Mantenimiento",
      "plazo": "1 mes",
      "prioridad": "Media",
      "riesgoRelacionado": "Ruido > 85 dB (Corte)",
      "verificacion": "Sonometría < 85 dB en puestos adyacentes",
      "status": "Pendiente"
    },
    {
      "id": "act-006",
      "accion": "Rediseño ergonómico de 3 estaciones de trabajo críticas",
      "responsable": "Gerente de Producción",
      "plazo": "2 meses",
      "prioridad": "Media",
      "riesgoRelacionado": "Movimientos repetitivos y posturas forzadas",
      "verificacion": "Evaluación ergonómica NOM-036, reducción 50% quejas",
      "status": "Pendiente"
    },
    {
      "id": "act-007",
      "accion": "Capacitación en uso de EPP y procedimientos de trabajo seguro",
      "responsable": "Coordinador de Seguridad",
      "plazo": "1 mes",
      "prioridad": "Alta",
      "riesgoRelacionado": "Todos los riesgos identificados",
      "verificacion": "100% de personal capacitado con evaluación aprobatoria",
      "status": "Pendiente"
    },
    {
      "id": "act-008",
      "accion": "Aplicación de evaluación NOM-035-STPS-2018 (riesgos psicosociales)",
      "responsable": "Recursos Humanos",
      "plazo": "1.5 meses",
      "prioridad": "Baja",
      "riesgoRelacionado": "Fatiga y estrés laboral",
      "verificacion": "Aplicación y análisis según guía de referencia II",
      "status": "Pendiente"
    }
  ]
}
```

### Connie Finaliza

**Connie:**
```
Tu plan de acción está listo. Como puedes ver, tienes:
- 2 acciones **Críticas** (EPP respiratorio y cabina de pintura)
- 3 acciones de **Alta** prioridad
- 2 de **Media** prioridad
- 1 de **Baja** prioridad

Las acciones siguen la jerarquía de controles: primero ingeniería (cabinas, extracción), luego sustitución (pinturas), después administrativos (capacitación) y finalmente EPP.

**Puedes:**
📄 Descargar el reporte completo en PDF
✉️ Enviarlo a tu correo
⏰ Agendar recordatorios de seguimiento
💬 Solicitar asesoría personalizada de un experto humano de Conexus

Este análisis considera las NOMs mexicanas aplicables y mejores prácticas internacionales (ISO 45001, ISO 31000).

¿Hay algo más en lo que pueda ayudarte?
```

---

## 📝 Ejemplo 2: Usuario con Pregunta Específica

**Usuario:** "¿Qué EPP necesito para soldadura?"

**Connie:**
```
Para soldadura, el EPP requerido depende del tipo de soldadura y metales, pero generalmente incluye:

**Mínimo requerido (NOM-017-STPS):**
1. **Protección respiratoria:** Mascarilla P100 con filtros para humos metálicos
2. **Protección visual:** Careta con cristal de sombra 10-12 según amperaje
3. **Protección manos:** Guantes de carnaza tipo soldador
4. **Protección cuerpo:** Mandil de carnaza, mangas
5. **Protección pies:** Botas de seguridad con puntera

Sin embargo, el EPP es el **último nivel** de la jerarquía de controles. Antes deberías considerar:

1. **Ventilación/extracción localizada** (brazos extractores)
2. **Rotación de personal** en áreas de alta exposición
3. **Procedimientos de trabajo** seguro

¿Te gustaría que realice un análisis completo de tu operación de soldadura para recomendarte soluciones integrales y proveedores?
```

---

## 📝 Ejemplo 3: Seguimiento Post-Análisis

**Usuario:** "Ya implementamos la cabina de pintura, ¿cómo verificamos que funciona bien?"

**Connie:**
```
Excelente que ya implementaron el control de ingeniería. Para verificar su efectividad:

**Verificaciones técnicas:**
1. **Monitoreo de VOCs:** 
   - Nivel objetivo: < 50 ppm
   - Frecuencia: Mensual inicial, trimestral después
   - Instrumento: Fotoionización (PID)

2. **Velocidad de captura:**
   - Mínimo: 0.5 m/s en abertura
   - Verificar con anemómetro

3. **Inspección de filtros:**
   - Revisar manómetro diferencial
   - Cambio según especificaciones fabricante

4. **Pruebas de humo:**
   - Verificar flujo de aire correcto

**Verificación con personal:**
- Encuesta de percepción de olores
- Reducción de síntomas (irritación ojos/vías respiratorias)
- Cumplimiento de uso

**Normativa aplicable:**
- NOM-010-STPS-2014 (agentes químicos)
- NOM-025-STPS-2008 (iluminación y ventilación)

¿Necesitas que te sugiera proveedores de monitoreo ambiental certificados en tu zona?
```

---

**Estos ejemplos muestran el comportamiento esperado de Connie en diferentes escenarios.**

