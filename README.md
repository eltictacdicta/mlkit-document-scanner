# ML Kit Document Scanner

A React Native mobile application built with Expo that uses Google's ML Kit Document Scanner to capture and process documents with your device camera.

[Versión en Español](#ml-kit-document-scanner-español) | [English Version](#ml-kit-document-scanner)

---

## 📱 Features

- **Document Scanning**: Capture documents using your device camera with automatic edge detection
- **ML Kit Integration**: Powered by Google's ML Kit for accurate document detection
- **Multiple Result Formats**: Get scanned documents in various formats (PDF, JPEG, etc.)
- **Modern UI**: Built with Expo Router and modern React Native components
- **Cross-Platform**: Supports both Android and iOS
- **Dark Mode**: Automatic light/dark mode support

## 🛠️ Technologies

- **React Native**: 0.81.4
- **Expo**: ~54.0.12
- **Expo Router**: ~6.0.10 (File-based routing)
- **ML Kit Document Scanner**: @infinitered/react-native-mlkit-document-scanner ^3.1.0
- **TypeScript**: ~5.9.2
- **React**: 19.1.0

## 📋 Prerequisites

- Node.js (LTS version recommended)
- npm or yarn
- For Android: Android Studio and Android SDK
- For iOS: Xcode (macOS only)
- Expo CLI

## 🚀 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd mlkit-document-scanner
```

2. Install dependencies:
```bash
npm install
```

## 🏃 Running the Application

### Start the development server:
```bash
npm start
```

### Run on Android:
```bash
npm run android
```

### Run on iOS:
```bash
npm run ios
```

### Run on Web:
```bash
npm run web
```

## 📱 Usage

1. Launch the application
2. Tap the "Scan Document" button on the home screen
3. Point your camera at a document
4. The ML Kit scanner will automatically detect document edges
5. Capture the document
6. The scanned result will be logged to the console

### Configuration Options

The scanner can be configured with the following options:

- `pageLimit`: Maximum number of pages to scan (default: 1)
- `galleryImportAllowed`: Allow importing from gallery (default: false)
- `resultFormats`: Output format options (PDF, JPEG, etc.)

Example:
```typescript
const result = await launchDocumentScannerAsync({
  pageLimit: 1,
  galleryImportAllowed: false,
  resultFormats: ResultFormatOptions.ALL,
});
```

## 📁 Project Structure

```
mlkit-document-scanner/
├── app/                    # Application screens
│   ├── (tabs)/            # Tab navigation screens
│   │   ├── index.tsx      # Home screen with scanner
│   │   └── explore.tsx    # Explore/info screen
│   └── _layout.tsx        # Root layout
├── assets/                # Images and static assets
├── components/            # Reusable components
├── constants/             # Theme and constants
├── hooks/                 # Custom React hooks
├── android/               # Android native code
└── package.json          # Dependencies
```

## 🔧 Development Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS device/simulator
- `npm run web` - Run on web browser
- `npm run lint` - Run ESLint
- `npm run reset-project` - Reset project to initial state

## 📦 Building for Production

### Android:
```bash
npm run android -- --variant=release
```

### iOS:
```bash
npm run ios -- --configuration Release
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is private and not licensed for public use.

## 🔗 Related Documentation

- [Expo Documentation](https://docs.expo.dev/)
- [React Native ML Kit Document Scanner](https://github.com/infinitered/react-native-mlkit-document-scanner)
- [Google ML Kit](https://developers.google.com/ml-kit)
- [Expo Router](https://docs.expo.dev/router/introduction/)

---

# ML Kit Document Scanner (Español)

Una aplicación móvil React Native construida con Expo que utiliza el Escáner de Documentos ML Kit de Google para capturar y procesar documentos con la cámara de tu dispositivo.

## 📱 Características

- **Escaneo de Documentos**: Captura documentos usando la cámara de tu dispositivo con detección automática de bordes
- **Integración con ML Kit**: Impulsado por ML Kit de Google para una detección precisa de documentos
- **Múltiples Formatos de Resultado**: Obtén documentos escaneados en varios formatos (PDF, JPEG, etc.)
- **Interfaz Moderna**: Construida con Expo Router y componentes modernos de React Native
- **Multiplataforma**: Compatible con Android e iOS
- **Modo Oscuro**: Soporte automático para modo claro/oscuro

## 🛠️ Tecnologías

- **React Native**: 0.81.4
- **Expo**: ~54.0.12
- **Expo Router**: ~6.0.10 (Enrutamiento basado en archivos)
- **ML Kit Document Scanner**: @infinitered/react-native-mlkit-document-scanner ^3.1.0
- **TypeScript**: ~5.9.2
- **React**: 19.1.0

## 📋 Prerequisitos

- Node.js (se recomienda versión LTS)
- npm o yarn
- Para Android: Android Studio y Android SDK
- Para iOS: Xcode (solo macOS)
- Expo CLI

## 🚀 Instalación

1. Clona el repositorio:
```bash
git clone <url-del-repositorio>
cd mlkit-document-scanner
```

2. Instala las dependencias:
```bash
npm install
```

## 🏃 Ejecutar la Aplicación

### Iniciar el servidor de desarrollo:
```bash
npm start
```

### Ejecutar en Android:
```bash
npm run android
```

### Ejecutar en iOS:
```bash
npm run ios
```

### Ejecutar en Web:
```bash
npm run web
```

## 📱 Uso

1. Inicia la aplicación
2. Toca el botón "Scan Document" en la pantalla principal
3. Apunta la cámara hacia un documento
4. El escáner ML Kit detectará automáticamente los bordes del documento
5. Captura el documento
6. El resultado escaneado se registrará en la consola

### Opciones de Configuración

El escáner puede configurarse con las siguientes opciones:

- `pageLimit`: Número máximo de páginas a escanear (predeterminado: 1)
- `galleryImportAllowed`: Permitir importar desde la galería (predeterminado: false)
- `resultFormats`: Opciones de formato de salida (PDF, JPEG, etc.)

Ejemplo:
```typescript
const result = await launchDocumentScannerAsync({
  pageLimit: 1,
  galleryImportAllowed: false,
  resultFormats: ResultFormatOptions.ALL,
});
```

## 📁 Estructura del Proyecto

```
mlkit-document-scanner/
├── app/                    # Pantallas de la aplicación
│   ├── (tabs)/            # Pantallas de navegación por pestañas
│   │   ├── index.tsx      # Pantalla principal con escáner
│   │   └── explore.tsx    # Pantalla de exploración/información
│   └── _layout.tsx        # Layout raíz
├── assets/                # Imágenes y recursos estáticos
├── components/            # Componentes reutilizables
├── constants/             # Tema y constantes
├── hooks/                 # Hooks personalizados de React
├── android/               # Código nativo de Android
└── package.json          # Dependencias
```

## 🔧 Scripts de Desarrollo

- `npm start` - Iniciar el servidor de desarrollo de Expo
- `npm run android` - Ejecutar en dispositivo/emulador Android
- `npm run ios` - Ejecutar en dispositivo/simulador iOS
- `npm run web` - Ejecutar en navegador web
- `npm run lint` - Ejecutar ESLint
- `npm run reset-project` - Reiniciar proyecto al estado inicial

## 📦 Compilar para Producción

### Android:
```bash
npm run android -- --variant=release
```

### iOS:
```bash
npm run ios -- --configuration Release
```

## 🤝 Contribuir

1. Haz un fork del repositorio
2. Crea tu rama de característica (`git checkout -b feature/CaracteristicaIncreible`)
3. Haz commit de tus cambios (`git commit -m 'Añadir alguna CaracteristicaIncreible'`)
4. Haz push a la rama (`git push origin feature/CaracteristicaIncreible`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es privado y no está licenciado para uso público.

## 🔗 Documentación Relacionada

- [Documentación de Expo](https://docs.expo.dev/)
- [React Native ML Kit Document Scanner](https://github.com/infinitered/react-native-mlkit-document-scanner)
- [Google ML Kit](https://developers.google.com/ml-kit)
- [Expo Router](https://docs.expo.dev/router/introduction/)

---

## 📞 Support / Soporte

For issues and questions, please open an issue in the repository.

Para problemas y preguntas, por favor abre un issue en el repositorio.
