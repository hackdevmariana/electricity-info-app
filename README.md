# Electricity Info App

Una aplicación React moderna para mostrar información sobre electricidad, construida con TypeScript, Vite y React Query.

## 🚀 Características

- **React Query**: Manejo eficiente del estado del servidor y caché
- **Axios**: Cliente HTTP robusto para llamadas a APIs
- **TypeScript**: Tipado estático para mayor seguridad del código
- **Vite**: Bundler rápido para desarrollo
- **Lucide React**: Iconos modernos y consistentes
- **Diseño Moderno**: UI atractiva con efectos de glassmorphism
- **Responsive**: Diseño adaptativo para móviles y desktop

## 🛠️ Tecnologías

- React 18
- TypeScript
- Vite
- @tanstack/react-query
- Axios
- Lucide React
- CSS3 con efectos modernos

## 📦 Instalación

1. Clona el repositorio:
```bash
git clone <url-del-repositorio>
cd electricity-info-app
```

2. Instala las dependencias:
```bash
npm install
```

3. Inicia el servidor de desarrollo:
```bash
npm run dev
```

4. Abre tu navegador en `http://localhost:3000`

## 🏗️ Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Previsualiza la build de producción

## 🏛️ Estructura del Proyecto

```
src/
├── components/          # Componentes React
│   └── ElectricityInfo.tsx
├── hooks/              # Custom hooks
├── types/              # Definiciones de tipos TypeScript
├── App.tsx             # Componente principal
├── App.css             # Estilos del componente App
├── main.tsx            # Punto de entrada
└── index.css           # Estilos globales
```

## 🔧 Configuración de React Query y Axios

La aplicación está configurada con React Query y Axios para manejar:

### React Query:
- **Caché inteligente**: Los datos se almacenan en caché por 10 minutos
- **Tiempo de frescura**: Los datos se consideran frescos por 5 minutos
- **Reintentos**: Hasta 3 intentos en caso de error
- **DevTools**: Herramientas de desarrollo incluidas

### Axios:
- **Interceptores**: Logging automático de requests y responses
- **Manejo de errores**: Centralizado con códigos de estado HTTP
- **Timeout**: Configurado a 10 segundos
- **Headers**: Configuración automática de Content-Type
- **Fallback**: Datos simulados cuando la API no está disponible

## 🎨 Características del Diseño

- Gradientes modernos
- Efectos de glassmorphism
- Animaciones suaves
- Diseño responsive
- Paleta de colores atractiva

## 📱 Uso

La aplicación muestra información simulada sobre electricidad incluyendo:
- Precio actual por kWh
- Región
- Porcentaje de energía renovable
- Última actualización

Los datos se actualizan automáticamente y también se puede forzar una actualización manual.

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia ISC.
