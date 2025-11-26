# Guía de Personalización

## Cambiar el Nombre del Cliente

Para cambiar el nombre del cliente que aparece en la página de inicio, edita el archivo `src/App.tsx`:

**Localización:** Línea 7

```typescript
const clientName = 'Perez Auto Motors'; // ← Cambia esto
```

**Ejemplos:**
```typescript
const clientName = 'Mi Concesionario';
const clientName = 'AutoVentas Premium';
const clientName = 'Distribuidora de Autos XYZ';
```

## Agregar el logo de tu empresa

1. Coloca tu archivo de logo en la carpeta `src/assets/`
2. En el archivo `src/components/Home.tsx`, reemplaza el emoji (🏎️) por una imagen:

**Antes:**
```tsx
<span className="logo-icon">🏎️</span>
```

**Después:**
```tsx
<img src="/assets/tu-logo.png" alt="Logo" className="logo-icon" />
```

3. Ajusta el CSS en `src/styles/Home.css` según sea necesario.

## Cambiar colores de la aplicación

Los colores principales se encuentran en los archivos CSS. Los colores principales son:

- **Gradiente primario:** `#667eea` → `#764ba2`
- **Icono navbar:** `🚗` (línea 20 en Navbar.tsx)

### Para cambiar el gradiente:

Busca en los archivos CSS las referencias a:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

Y reemplázalas con tus colores preferidos.

## Agregar más secciones al navbar

En `src/App.tsx`, agrega un nuevo caso al switch:

```typescript
case 'nueva-seccion':
  return <TuNuevoComponente />;
```

En `src/components/Navbar.tsx`, agrega un nuevo botón:

```tsx
<li>
  <button
    className={`nav-link ${currentSection === 'nueva-seccion' ? 'active' : ''}`}
    onClick={() => handleNavClick('nueva-seccion')}
  >
    Tu Nueva Sección
  </button>
</li>
```

## Cambiar el nombre de la aplicación

En `src/components/Navbar.tsx`, línea 20:

```tsx
<span className="brand-text">AutoAPI</span> // ← Cambia esto
```

## Modificar los datos mostrados en las cards de marcas

En `src/components/MakeCard.tsx`, puedes agregar más información. Por ejemplo:

```tsx
<p className="card-description">Más información aquí</p>
```

## Personalizar los mensajes de bienvenida

En `src/components/Home.tsx`, edita el contenido del div `welcome-message`.

---

¡Siéntete libre de personalizar la aplicación según tus necesidades! 🎨
