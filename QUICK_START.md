# 🚀 Guía Rápida - Connie para Conexus

## ⚡ Inicio Rápido (5 minutos)

### 1. Clonar o navegar al proyecto

```bash
cd ehs-conexus
```

### 2. Instalar dependencias (si no están instaladas)

```bash
npm install
```

### 3. Configurar variables de entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```env
# Elige UNA de estas opciones:

# Opción 1: Anthropic Claude (Recomendado)
ANTHROPIC_API_KEY=tu_api_key_de_anthropic

# Opción 2: OpenAI
OPENAI_API_KEY=tu_api_key_de_openai

# Opción 3: Google Gemini
GOOGLE_GENERATIVE_AI_API_KEY=tu_api_key_de_google
```

**¿Dónde conseguir las API Keys?**
- **Anthropic:** https://console.anthropic.com/
- **OpenAI:** https://platform.openai.com/api-keys
- **Google:** https://makersuite.google.com/app/apikey

### 4. Iniciar el servidor de desarrollo

```bash
npm run dev
```

### 5. Abrir en el navegador

```
http://localhost:3000
```

---

## 💬 Probando Connie

### Primera Conversación

1. En la página principal, escribe en el chat:
   ```
   Hola, necesito ayuda con análisis de riesgos de mi empresa
   ```

2. Connie responderá con una bienvenida y mostrará el **formulario de diagnóstico**

3. Completa el formulario:
   - **Paso 1:** Datos de la empresa
   - **Paso 2:** Selecciona riesgos identificados

4. Haz clic en "Iniciar Análisis"

5. Connie procesará la información y mostrará:
   - ✅ **Matriz de riesgos 5×5**
   - ✅ **Cards de proveedores sugeridos**
   - ✅ **Plan de acción priorizado**

---

## 🎯 Comandos Útiles

```bash
# Desarrollo
npm run dev          # Iniciar en modo desarrollo

# Producción
npm run build        # Compilar para producción
npm run start        # Iniciar en producción

# Calidad de código
npm run lint         # Verificar linting
```

---

## 📁 Estructura del Proyecto (Nuevos Archivos)

```
ehs-conexus/
├── components/
│   ├── diagnostic-form.tsx       ⭐ Formulario de diagnóstico
│   ├── risk-matrix.tsx           ⭐ Matriz de riesgos 5×5
│   ├── provider-cards.tsx        ⭐ Cards de proveedores
│   ├── action-plan.tsx           ⭐ Plan de acción
│   ├── connie-section.tsx        ⭐ Orquestador
│   └── ui/
│       └── select.tsx            ⭐ Componente Select
├── lib/
│   ├── agents/
│   │   └── tools/
│   │       ├── connie-tools.tsx  ⭐ Herramientas de Connie
│   │       └── index.tsx         📝 Actualizado
│   └── data/
│       └── sample-providers.ts   ⭐ Datos de ejemplo
├── app/
│   └── actions.tsx               📝 System prompt actualizado
├── CONNIE_README.md              📚 Documentación completa
├── CONNIE_EXAMPLES.md            📚 Ejemplos de uso
├── IMPLEMENTATION_SUMMARY.md     📚 Resumen de implementación
└── QUICK_START.md                📚 Esta guía

⭐ = Archivos nuevos
📝 = Archivos actualizados
📚 = Documentación
```

---

## 🧪 Datos de Prueba

### Empresa de Ejemplo

**Perfil:**
- Nombre: Industrias ABC S.A. de C.V.
- Sector: Manufactura metalmecánica
- Ubicación: Monterrey, N.L.
- Empleados: 75
- Procesos: Soldadura, corte con plasma, pintura industrial

**Riesgos para seleccionar:**
- ✅ Químicos: Inhalación, Contacto con la piel
- ✅ Físicos: Ruido, Radiación, Estrés térmico
- ✅ Ergonómicos: Repetición, Malas posturas
- ✅ Psicosociales: Carga de trabajo

---

## 🔧 Personalización Rápida

### Cambiar el nombre de la IA

**Archivo:** `app/actions.tsx`
**Línea:** ~62

```typescript
messages = [{
  "role": "system", 
  "content": `Nombre de la IA: Conny  // ⬅️ Cambiar aquí
Empresa: CONEXUS
...`
```

### Agregar más proveedores

**Archivo:** `lib/data/sample-providers.ts`

```typescript
export const sampleProviders: Provider[] = [
  // ... proveedores existentes
  {
    id: 'prov-011',
    nombre: 'Tu Nombre',
    empresa: 'Tu Empresa',
    ciudad: 'Tu Ciudad',
    estado: 'Tu Estado',
    pais: 'México',
    solucion: 'Descripción de tu solución',
    tipoSolucion: 'EPP', // o 'Capacitación', 'Ingeniería', etc.
    riesgoQueCubre: ['Riesgo 1', 'Riesgo 2'],
    industrias: ['Industria 1'],
    contacto: {
      telefono: '+52 XX XXXX XXXX',
      email: 'contacto@tuempresa.com',
      whatsapp: '+52XXXXXXXXXX'
    }
  }
]
```

### Modificar los niveles de riesgo

**Archivo:** `components/risk-matrix.tsx`
**Función:** `getRiskColor` y escala en leyenda

```typescript
// Cambiar los rangos aquí:
// 1-8: Bajo 🟢
// 9-12: Moderado 🟡
// 13-18: Medio-Alto 🟠
// 19-25: Crítico 🔴
```

---

## 🐛 Solución de Problemas Comunes

### Error: "API Key not found"

**Solución:**
1. Verifica que el archivo `.env.local` exista en la raíz
2. Asegúrate de que la API key esté correcta
3. Reinicia el servidor (`Ctrl+C` y `npm run dev`)

### La IA no muestra el formulario

**Posible causa:** La IA no está llamando a las herramientas

**Solución:**
1. Verifica que `app/actions.tsx` tenga el system prompt actualizado
2. Revisa la consola del navegador por errores
3. Intenta con un prompt más directo: "Quiero comenzar un diagnóstico"

### Los proveedores no aparecen

**Solución:**
1. Verifica que `lib/data/sample-providers.ts` esté importado correctamente
2. Revisa que la herramienta `showProviders` esté recibiendo el array de proveedores
3. Mira la consola del navegador por errores

### Error de compilación en Select

**Solución:**
```bash
npm install @radix-ui/react-select
```

---

## 📊 Verificar que Todo Funciona

### Checklist de Verificación

- [ ] El servidor inicia sin errores
- [ ] La página principal carga correctamente
- [ ] Puedes escribir en el chat
- [ ] Connie responde a tus mensajes
- [ ] El formulario de diagnóstico aparece
- [ ] Puedes completar ambos pasos del formulario
- [ ] La matriz de riesgos se muestra con colores
- [ ] Las cards de proveedores aparecen
- [ ] Puedes filtrar proveedores
- [ ] El plan de acción se muestra al final

---

## 📚 Siguiente Paso

Una vez que hayas probado el flujo básico:

1. **Lee la documentación completa:** `CONNIE_README.md`
2. **Revisa los ejemplos:** `CONNIE_EXAMPLES.md`
3. **Consulta el resumen de implementación:** `IMPLEMENTATION_SUMMARY.md`

---

## 💡 Tips Profesionales

### Para mejores resultados con la IA:

1. **Sé específico:** En lugar de "Hola", di "Quiero analizar riesgos de mi planta de manufactura"
2. **Usa el flujo completo:** Completa todos los pasos para ver todas las funcionalidades
3. **Prueba diferentes industrias:** Manufactura, Construcción, Servicios, etc.
4. **Experimenta con riesgos:** Selecciona diferentes combinaciones para ver cómo la IA adapta su análisis

---

## 🎨 Personalización del Tema

El proyecto usa `next-themes` para tema claro/oscuro.

**Cambiar entre temas:**
- Busca el botón de tema en la interfaz (icono de sol/luna)
- O presiona el atajo de teclado si está configurado

---

## 🚀 ¡Listo para Producción!

### Antes de desplegar:

1. **Configurar variables de entorno en producción**
   - No subas `.env.local` a git
   - Usa variables de entorno de tu hosting (Vercel, Railway, etc.)

2. **Compilar para producción**
   ```bash
   npm run build
   ```

3. **Probar el build localmente**
   ```bash
   npm run start
   ```

4. **Desplegar**
   - Vercel: `vercel --prod`
   - O conecta tu repositorio para deployment automático

---

## 📞 ¿Necesitas Ayuda?

- **Documentación técnica:** `CONNIE_README.md`
- **Ejemplos de conversaciones:** `CONNIE_EXAMPLES.md`
- **Resumen de implementación:** `IMPLEMENTATION_SUMMARY.md`

---

**¡Disfruta usando Connie! 🤖✨**

