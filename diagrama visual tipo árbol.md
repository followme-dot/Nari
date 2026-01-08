backend/
├── api/                 # Integraciones externas (marketData, orders, payment, products, etc.)
│   ├── marketData.ts
│   ├── nariDevice.ts
│   ├── orders.ts
│   ├── payment.ts
│   └── products.ts
├── config/              # Configuración global
│   └── database.ts
├── controllers/         # Lógica de negocio
│   ├── CartController.ts
│   ├── OrderController.ts
│   └── UserController.ts
├── data/                # Semillas / inicialización
│   └── seed.ts
├── models/              # Tipos y modelos
│   └── types.ts
├── repositories/        # Acceso a datos
│   ├── AddressRepository.ts
│   ├── BaseRepository.ts
│   ├── CartRepository.ts
│   ├── OrderRepository.ts
│   ├── UserRepository.ts
│   ├── WaitlistRepository.ts
│   └── index.ts
├── routes/              # Definición de rutas
│   └── api.ts
├── server.ts            # Punto de entrada principal
├── server-example.ts    # Ejemplo alternativo
├── tsconfig.json        # Configuración TypeScript
├── package.json         # Dependencias backend
└── README.md
frontend/
├── src/
│   ├── assets/          # Imágenes y recursos estáticos
│   │   └── logo.png
│   ├── components/      # Vistas y secciones grandes
│   │   ├── About.tsx
│   │   ├── Dashboard.tsx
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── Cart.tsx
│   │   └── ...
│   ├── ui/              # Componentes reutilizables de UI
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── select.tsx
│   │   ├── dialog.tsx
│   │   ├── tooltip.tsx
│   │   └── utils.ts
│   ├── App.tsx          # Componente raíz
│   ├── main.tsx         # Punto de entrada React
│   └── index.css        # Estilos base
├── styles/              # CSS global
│   └── globals.css
├── index.html           # HTML base
├── vite.config.ts       # Configuración Vite (alias @)
├── tsconfig.json        # Configuración TypeScript (paths @/*)
├── package.json         # Dependencias frontend
└── README.md
