# Pedro Pascual - Alta Costura
## Product Requirements Document

### Fecha de Creación
Diciembre 2025

### Problema Original
Crear una página web elegante para la marca personal de moda "Pedro Pascual" de alta costura, que incluya:
- Diseño basado en la paleta de colores del logotipo
- Secciones: Hero, Colección/Galería, Sobre el Atelier, Contacto, Newsletter
- Funcionalidades: Newsletter y sistema de citas
- Diseño sofisticado que refleje el lujo y exclusividad de la marca

### Arquitectura Técnica
**Frontend:** React + Tailwind CSS + Shadcn UI
**Backend:** FastAPI + MongoDB (preparado para futuras funcionalidades)
**Deployment:** Preview environment en Emergent

### Paleta de Colores Implementada
- **Primary:** Beige cremoso (#F5F0E5) - extraído del logo
- **Secondary:** Negro elegante (#1a1a1a) - texto y elementos principales
- **Accent:** Dorado suave (#C9A961) - acentos y hover states
- **Tipografía:** 
  - Serif: 'Cormorant Garamond' (títulos y elementos elegantes)
  - Sans-serif: 'Montserrat' (texto general)

### Usuarios Objetivo
- Novias buscando vestidos exclusivos
- Clientes de alta costura
- Personas interesadas en prendas personalizadas
- Estudiantes del Sistema Martí

### Lo Que Se Ha Implementado (Diciembre 2025)

#### ✅ Fase 1: Frontend Completo - COMPLETADO
1. **Header/Navegación**
   - Logo clickable
   - Navegación smooth scroll
   - Menú responsive para móvil
   - Botón CTA "Reservar Cita"

2. **Hero Section**
   - Logo prominente con animación fade-in
   - Título "Alta Costura" con tipografía elegante
   - Subtítulo con color dorado
   - Dos CTAs: "Reservar Consulta" y "Ver Colección"
   - Indicador de scroll animado
   - Efectos decorativos con blur

3. **Colección/Galería**
   - Grid responsive (1-2-3 columnas)
   - 3 piezas de la colección con imágenes reales del cliente:
     * Vestido Negro de Gala
     * Creación Dorada
     * Bordado Exclusivo
   - Hover effects elegantes
   - Modal para ver detalles ampliados
   - Animaciones de entrada escalonadas

4. **About/Atelier Section**
   - Grid de 2 imágenes (Pedro + Sistema Martí)
   - Texto sobre la filosofía de la marca
   - 4 features cards:
     * Sistema Martí
     * Especialidades (Lencería, Corsetería, Modistería, Sastrería)
     * Alta Costura
     * Aprendizaje Continuo
   - CTA para agendar consulta

5. **Formulario de Contacto/Citas**
   - Campos: Nombre, Email, Teléfono (requeridos)
   - Campos opcionales: Servicio, Fecha preferida, Mensaje
   - Validación de formulario
   - Toast notifications (usando Sonner)
   - Sección de información de contacto
   - Quote box con frase inspiracional

6. **Newsletter Section**
   - Diseño en contraste (fondo negro)
   - Input de email
   - Botón de suscripción
   - Mensaje de privacidad

7. **Footer**
   - Logo y descripción
   - Links sociales (Instagram, Facebook, Email)
   - Enlaces rápidos (smooth scroll)
   - Lista de servicios
   - Copyright y políticas
   - Totalmente responsive

#### 🎨 Características de Diseño Implementadas
- Animaciones CSS personalizadas (fade-in, fade-in-up)
- Transiciones suaves en todos los elementos interactivos
- Hover effects con transform y shadow
- Scrollbar personalizado
- Focus states accesibles
- Responsive design completo (móvil, tablet, desktop)
- Fuentes de Google Fonts integradas
- Sistema de colores consistente basado en el logo

#### 📁 Archivos Creados
```
/app/frontend/src/
├── components/
│   ├── Header.jsx
│   ├── Hero.jsx
│   ├── Collection.jsx
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── Newsletter.jsx
│   └── Footer.jsx
├── pages/
│   └── Home.jsx
├── App.js (actualizado)
├── App.css (actualizado)
└── index.css (actualizado con fuentes y animaciones)
```

### Backlog Priorizado

#### 🔴 P0 - Core Features (Próxima fase)
- [ ] Backend para formulario de contacto
  * Endpoint POST /api/appointments
  * Validación de datos
  * Almacenamiento en MongoDB
  * Email notifications
- [ ] Backend para newsletter
  * Endpoint POST /api/newsletter
  * Almacenamiento de suscriptores
  * Integración con servicio de email marketing
- [ ] Sistema de administración básico
  * Ver citas solicitadas
  * Ver suscriptores de newsletter

#### 🟡 P1 - Enhancement Features
- [ ] Galería expandida con más piezas
- [ ] Sistema de categorías para colecciones
- [ ] Formulario de contacto con validación avanzada
- [ ] Integración con calendario para citas
- [ ] Envío automático de confirmación por email
- [ ] SEO optimization (meta tags, sitemap)
- [ ] Google Analytics integration

#### 🟢 P2 - Nice to Have
- [ ] Blog section para compartir proceso creativo
- [ ] Testimonios de clientes
- [ ] Video showcase del atelier
- [ ] Sección de prensa/publicaciones
- [ ] Multi-idioma (Español/Inglés)
- [ ] Instagram feed integration
- [ ] Sistema de reserva de citas con calendario interactivo

### Próximos Pasos Inmediatos
1. Validar el diseño con el cliente
2. Ajustar detalles visuales según feedback
3. Implementar backend para formularios
4. Testing completo end-to-end
5. Optimización de rendimiento

### Notas Técnicas
- Todas las imágenes del cliente están siendo servidas desde Emergent CDN
- La aplicación usa Sonner para notificaciones toast
- Navegación implementada con smooth scroll nativo
- Sin dependencias de jQuery o librerías pesadas
- 100% responsive usando Tailwind CSS breakpoints

### Métricas de Éxito
- Tiempo de carga < 3 segundos
- 100% responsive en todos los dispositivos
- Tasa de conversión de formulario de contacto > 5%
- Bounce rate < 40%
