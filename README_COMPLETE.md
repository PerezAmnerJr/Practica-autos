# 🚗 AutoAPI - Aplicación de Marcas de Vehículos

Una aplicación moderna desarrollada con **React** y **TypeScript** que consume la API de NHTSA (National Highway Traffic Safety Administration) para mostrar información sobre marcas de vehículos tipo automóvil.

## 📋 Requisitos Cumplidos

✅ **Topbar/Navbar** con las siguientes secciones:
- Inicio
- Marcas de vehículos
- Acerca de
- Compras

✅ **Página Principal (Inicio)** con:
- Logo decorativo (🏎️)
- Palabra "INICIO"
- Nombre del cliente
- Mensaje de bienvenida

✅ **Sección Marcas de Vehículos** con:
- Consumo de la API de NHTSA
- Cards interactivas de marcas
- Búsqueda y filtrado en tiempo real
- Indicador de cantidad de resultados
- Loading y manejo de errores

## 🚀 Tecnologías Utilizadas

- **React 19.2** - Framework UI
- **TypeScript 5.9** - Tipado estático
- **Vite 7.2** - Build tool y dev server
- **CSS3** - Estilos modernos con gradientes y animaciones

## 📂 Estructura del Proyecto

```
src/
├── components/          # Componentes React reutilizables
│   ├── Navbar.tsx      # Barra de navegación
│   ├── Home.tsx        # Página de inicio
│   ├── VehicleMakes.tsx # Página de marcas (consume API)
│   ├── MakeCard.tsx    # Tarjeta de marca individual
│   ├── About.tsx       # Página acerca de
│   └── Purchases.tsx   # Página de compras
├── services/           # Servicios/APIs
│   └── vehicleService.ts # Servicio para consumir API de NHTSA
├── styles/             # Estilos CSS por componente
│   ├── Navbar.css
│   ├── Home.css
│   ├── VehicleMakes.css
│   ├── MakeCard.css
│   ├── About.css
│   └── Purchases.css
├── App.tsx             # Componente raíz
├── App.css             # Estilos globales
├── main.tsx            # Punto de entrada
└── index.css           # Reset y estilos globales
```

## 🔌 API Consumida

**Endpoint:** https://vpic.nhtsa.dot.gov/api/vehicles/GetMakesForVehicleType/car?format=json

**Respuesta:** Lista de marcas de vehículos con sus IDs

```json
{
  "Count": 127,
  "Message": "Query returned 0 or more records",
  "SearchCriteria": "VTYPE_CAR",
  "Results": [
    {
      "MakeId": 440,
      "MakeName": "Acura"
    },
    // ... más marcas
  ]
}
```

## 📦 Instalación y Configuración

### Requisitos previos
- Node.js 16+ y npm

### Pasos de instalación

1. **Clonar o navegar al directorio del proyecto:**
```bash
cd "c:\Users\perez\Desktop\practica autos"
```

2. **Instalar dependencias:**
```bash
npm install
```

3. **Iniciar servidor de desarrollo:**
```bash
npm run dev
```

La aplicación se abrirá automáticamente en `http://localhost:5174`

## 🛠️ Scripts Disponibles

- **`npm run dev`** - Inicia el servidor de desarrollo
- **`npm run build`** - Compila el proyecto para producción
- **`npm run preview`** - Visualiza la build de producción localmente
- **`npm run lint`** - Ejecuta ESLint para verificar código

## 🎨 Características de Diseño

### Colores principales
- Gradiente primario: `#667eea` → `#764ba2` (morado a azul)
- Fondo: `#f5f7fa` (gris claro)
- Texto: `#333` (gris oscuro)

### Animaciones
- Deslizamiento suave de componentes
- Hover effects en botones y cards
- Spinner de carga animado
- Bounce animation en el logo

### Responsividad
- Mobile-first design
- Breakpoint: 768px (tablet)
- Navbar colapsable en móvil
- Grid adaptable de cards

## 🔍 Características Principales

### 1. Navegación
- Navbar sticky en la parte superior
- Menú hamburguesa en dispositivos móviles
- Indicador de sección activa
- Transiciones suaves

### 2. Página de Inicio
- Logo animado
- Información del cliente personalizable
- Diseño centrado y profesional
- Animación de entrada suave

### 3. Marcas de Vehículos
- **Carga de datos:** Obtiene automáticamente 127 marcas de la API
- **Búsqueda:** Filtra marcas en tiempo real
- **Cards:** Diseño moderno con iconos y animaciones
- **Estados:** Loading, error, y resultados
- **Contador:** Muestra cantidad de resultados

### 4. Componentes Secundarios
- **About:** Información sobre la aplicación y API
- **Purchases:** Espacio para funcionalidad futura

## 📝 Servicios (vehicleService.ts)

El servicio encapsula la lógica de consumo de la API:

```typescript
// Obtener marcas de vehículos
const makes = await getMakesForCar();

// Interfaces TypeScript
interface VehicleMake {
  MakeId: number;
  MakeName: string;
}

interface ApiResponse {
  Count: number;
  Message: string;
  SearchCriteria: string;
  Results: VehicleMake[];
}
```

## 🎯 Mejoras Futuras Sugeridas

- [ ] Detalles de modelos por marca
- [ ] Comparador de vehículos
- [ ] Sistema de favoritos (localStorage)
- [ ] Carrito de compras
- [ ] Autenticación de usuario
- [ ] Base de datos para gestionar compras
- [ ] Filtros avanzados (año, tipo, precio)
- [ ] Integración con más endpoints de NHTSA

## 🐛 Resolución de Problemas

### Puerto 5174 ocupado
Si el puerto 5173 está en uso, Vite automáticamente usa el 5174.

### Errores de compilación TypeScript
Verificar que los imports usen `type` para tipos:
```typescript
import { type VehicleMake } from './services/vehicleService';
```

### API no responde
Verificar conexión a internet y que el endpoint de NHTSA esté disponible.

## 📄 Licencia

Este proyecto es de uso educativo.

## 👤 Autor

Desarrollado como práctica de consumo de APIs con React y TypeScript.

---

**¡Disfruta explorando las marcas de vehículos! 🚙**
