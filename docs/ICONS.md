# React Native Vector Icons - Guía de Uso

## 📋 Descripción

Esta aplicación utiliza `react-native-vector-icons` para mostrar iconos vectoriales de alta calidad en toda la interfaz. Se ha configurado un sistema personalizado de gestión de iconos para facilitar su uso y mantenimiento.

## 🎯 Características

- **10 familias de iconos** disponibles
- **Hook personalizado** para gestión centralizada
- **Mapeo de iconos** por categorías
- **TypeScript** completamente tipado
- **Colores y tamaños** predefinidos
- **Fallback automático** en caso de error

## 📚 Familias de Iconos Disponibles

1. **MaterialIcons** - Iconos de Material Design
2. **MaterialCommunityIcons** - Iconos comunitarios de Material Design
3. **Ionicons** - Iconos de Ionic Framework
4. **FontAwesome** - Iconos de Font Awesome 4
5. **FontAwesome5** - Iconos de Font Awesome 5
6. **Feather** - Iconos minimalistas
7. **AntDesign** - Iconos de Ant Design
8. **EvilIcons** - Iconos Evil
9. **Entypo** - Iconos Entypo
10. **Octicons** - Iconos de GitHub

## 🚀 Uso Básico

### Hook Principal

```tsx
import { useElectricityIcons } from '../hooks/useVectorIcons'

const MyComponent = () => {
  const icons = useElectricityIcons()
  
  // Obtener propiedades del icono
  const { IconComponent, name, size, color } = icons.flash(24, '#00d2d3')
  
  return (
    <IconComponent name={name} size={size} color={color} />
  )
}
```

### Hook Avanzado

```tsx
import { useVectorIcons } from '../hooks/useVectorIcons'

const MyComponent = () => {
  const { getIconProps, getIconComponent } = useVectorIcons()
  
  // Obtener propiedades completas
  const iconProps = getIconProps('flash', 32, '#00d2d3')
  
  // Obtener solo el componente
  const IconComponent = getIconComponent('flash')
  
  return (
    <IconComponent name="flash" size={32} color="#00d2d3" />
  )
}
```

## 🎨 Iconos Disponibles

### Electricidad
- `flash` - Rayo (Ionicons)
- `lightning` - Relámpago (MaterialIcons)
- `power` - Energía (MaterialIcons)
- `battery` - Batería (Ionicons)

### Ubicación
- `location` - Ubicación (Ionicons)
- `map-pin` - Pin de mapa (Feather)
- `place` - Lugar (MaterialIcons)

### Naturaleza
- `leaf` - Hoja (Ionicons)
- `tree` - Árbol (FontAwesome5)
- `renewable` - Renovable (MaterialCommunityIcons)

### Tiempo
- `time` - Tiempo (Ionicons)
- `clock` - Reloj (Feather)
- `schedule` - Horario (MaterialIcons)

### Configuración
- `settings` - Configuración (Ionicons)
- `notifications` - Notificaciones (Ionicons)
- `moon` - Luna (Ionicons)
- `language` - Idioma (Ionicons)

### Estado
- `success` - Éxito (MaterialIcons)
- `error` - Error (MaterialIcons)
- `warning` - Advertencia (Ionicons)

### Navegación
- `arrow-back` - Flecha atrás (Ionicons)
- `arrow-forward` - Flecha adelante (Ionicons)
- `chevron-right` - Chevron derecha (Ionicons)
- `chevron-left` - Chevron izquierda (Ionicons)

### Acciones
- `add` - Agregar (Ionicons)
- `remove` - Remover (Ionicons)
- `close` - Cerrar (Ionicons)
- `check` - Verificar (Ionicons)
- `edit` - Editar (Ionicons)
- `delete` - Eliminar (Ionicons)

## 🎯 Ejemplos Prácticos

### Icono con Estado

```tsx
const StatusIcon = ({ status }) => {
  const icons = useElectricityIcons()
  
  const getStatusIcon = () => {
    switch (status) {
      case 'success':
        return icons.success(24, '#00d2d3')
      case 'error':
        return icons.error(24, '#ff4757')
      case 'warning':
        return icons.warning(24, '#ffa500')
      default:
        return icons.info(24, '#667eea')
    }
  }
  
  const { IconComponent, name } = getStatusIcon()
  
  return <IconComponent name={name} size={24} color={color} />
}
```

### Icono Dinámico

```tsx
const DynamicIcon = ({ iconName, size = 24, color = '#00d2d3' }) => {
  const { getIconProps } = useVectorIcons()
  
  const iconProps = getIconProps(iconName, size, color)
  
  if (!iconProps) {
    return null // Fallback
  }
  
  const { IconComponent, name } = iconProps
  
  return <IconComponent name={name} size={size} color={color} />
}
```

## 🔧 Configuración

### Instalación

```bash
npm install react-native-vector-icons
```

### Configuración de React Native

```js
// react-native.config.js
module.exports = {
  dependencies: {
    'react-native-vector-icons': {
      platforms: {
        ios: null,
        android: null,
      },
    },
  },
  assets: ['./assets/fonts/'],
};
```

### Configuración de Babel

```js
// babel.config.js
module.exports = {
  presets: ['babel-preset-expo'],
  plugins: ['nativewind/babel'],
};
```

## 🎨 Personalización

### Agregar Nuevos Iconos

1. Edita el archivo `src/hooks/useVectorIcons.ts`
2. Agrega el nuevo icono al objeto `ICON_MAPPING`
3. Actualiza los tipos de TypeScript si es necesario

```tsx
const ICON_MAPPING = {
  // ... iconos existentes
  'new-icon': { type: 'Ionicons', name: 'new-icon' },
}
```

### Cambiar Colores por Defecto

```tsx
// En useElectricityIcons()
return {
  flash: (size: number = 24, color: string = '#tu-color') => 
    getIconProps('flash', size, color),
  // ...
}
```

## 🐛 Solución de Problemas

### Icono no se muestra

1. Verifica que el nombre del icono existe en la familia
2. Asegúrate de que la familia está importada
3. Revisa la consola para errores de mapeo

### Error de tipos TypeScript

1. Verifica que el icono está en `ICON_MAPPING`
2. Asegúrate de que los tipos están actualizados
3. Usa `as any` temporalmente si es necesario

### Iconos no se cargan en Android

1. Ejecuta `npx react-native link react-native-vector-icons`
2. Rebuild la aplicación
3. Verifica la configuración en `android/app/build.gradle`

## 📖 Recursos Adicionales

- [Documentación oficial](https://github.com/oblador/react-native-vector-icons)
- [Galería de iconos](https://oblador.github.io/react-native-vector-icons/)
- [Material Icons](https://material.io/icons/)
- [Ionicons](https://ionic.io/ionicons)
- [Font Awesome](https://fontawesome.com/)

## 🤝 Contribución

Para agregar nuevos iconos o mejorar la configuración:

1. Fork el repositorio
2. Crea una rama para tu feature
3. Agrega los iconos al mapeo
4. Actualiza la documentación
5. Envía un pull request
