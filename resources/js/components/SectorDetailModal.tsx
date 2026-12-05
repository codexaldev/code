import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { buildWhatsAppUrl, decodeProtectedEmail } from '@/lib/contact';
import { cn } from '@/lib/utils';
import type { CompanyContact } from '@/types/company';

export type SectorId =
    | 'veterinaries'
    | 'auto-shops'
    | 'retail'
    | 'services'
    | 'ventures';

type SectorIconName =
    | 'stethoscope'
    | 'calendar-clock'
    | 'syringe'
    | 'pill'
    | 'wallet'
    | 'heart-pulse'
    | 'clipboard-check'
    | 'wrench'
    | 'file-check'
    | 'cog'
    | 'list-checks'
    | 'credit-card'
    | 'message-square'
    | 'scan-barcode'
    | 'boxes'
    | 'truck'
    | 'banknote'
    | 'tags'
    | 'users'
    | 'contact-round'
    | 'calendar-days'
    | 'briefcase'
    | 'sliders'
    | 'receipt-text'
    | 'send'
    | 'shopping-bag'
    | 'user-check'
    | 'layers'
    | 'shield-check'
    | 'trending-up'
    | 'box'
    | 'layout-dashboard'
    | 'bell-ring'
    | 'shield'
    | 'bar-chart'
    | 'history'
    | 'user-cog'
    | 'monitor-smartphone'
    | 'file-bar-chart'
    | 'activity'
    | 'sparkles';

interface SectorModuleItem {
    name: string;
    description: string;
    icon: SectorIconName;
}

interface SectorWorkflowStep {
    title: string;
    description: string;
}

interface SectorDashboardSpec {
    label: string;
    detail: string;
    icon: SectorIconName;
}

interface SectorAccentTheme {
    accentHex: string;
    ambientGlow: string;
    topHairline: string;
    textClass: string;
    barClass: string;
    borderHoverClass: string;
    leftBorderClass: string;
    ctaClass: string;
}

interface SectorDetailSpecification {
    id: SectorId;
    tabLabel: string;
    sectorTag: string;
    heading: string;
    whatsappLabel: string;
    focusSummary: string;
    previewImageSrc: string;
    previewImageAlt: string;
    previewImagePositionClass: string;
    accent: SectorAccentTheme;
    modules: readonly SectorModuleItem[];
    workflowSteps: readonly [
        SectorWorkflowStep,
        SectorWorkflowStep,
        SectorWorkflowStep,
        SectorWorkflowStep,
    ];
    dashboardSpecs: readonly [
        SectorDashboardSpec,
        SectorDashboardSpec,
        SectorDashboardSpec,
        SectorDashboardSpec,
    ];
}

interface SectorDetailModalProps {
    sectorId: SectorId | null;
    contact: CompanyContact;
    onClose: () => void;
}

const CUSTOMIZATION_SCOPE_TEXT =
    'Cada panel se adapta a la forma real en que trabaja tu negocio: configuramos tus propios campos, categorías, perfiles de usuario, diseño con tu marca y respaldos periódicos, listo para crecer por etapas sin cambiar de sistema.';

const SECTOR_DETAIL_SPECS: Record<SectorId, SectorDetailSpecification> = {
    veterinaries: {
        id: 'veterinaries',
        tabLabel: 'VETERINARIAS',
        sectorTag: 'Clínicas veterinarias',
        heading: 'Panel de control para clínicas veterinarias',
        whatsappLabel: 'Veterinarias',
        focusSummary:
            'Centraliza la atención médica, el historial de cada mascota, la farmacia y la agenda diaria en un solo lugar, evitando fichas extraviadas, quiebres de stock y olvidos en vacunaciones.',
        previewImageSrc: '/images/sector-veterinary.webp',
        previewImageAlt:
            'Panel de gestión para clínicas veterinarias con citas, pacientes activos e inventario clínico',
        previewImagePositionClass: 'object-center',
        accent: {
            accentHex: '#2DD4BF',
            ambientGlow:
                'radial-gradient(ellipse 85% 60% at 12% 0%, rgba(45, 212, 191, 0.14), transparent 70%)',
            topHairline:
                'linear-gradient(90deg, rgba(45, 212, 191, 0.7), rgba(45, 212, 191, 0.12) 55%, transparent)',
            textClass: 'text-teal-300',
            barClass: 'bg-teal-400',
            borderHoverClass: 'hover:border-teal-400/40',
            leftBorderClass: 'border-l-teal-400/75',
            ctaClass:
                'bg-[#F8FAFC] text-[#05080F] hover:bg-teal-300 focus-visible:outline-teal-300',
        },
        modules: [
            {
                name: 'Expediente clínico digital',
                description:
                    'Ficha completa por mascota y propietario con historial de consultas, vacunas, cirugías, alergias, evolución de peso, tratamientos y recetas emitidas.',
                icon: 'stethoscope',
            },
            {
                name: 'Agenda de citas y servicios',
                description:
                    'Programación diaria y semanal para consultas, baños, peluquería y procedimientos, evitando cruces de horarios.',
                icon: 'calendar-clock',
            },
            {
                name: 'Calendario preventivo y avisos',
                description:
                    'Seguimiento automático de próximas vacunas y desparasitaciones con recordatorios por WhatsApp al propietario.',
                icon: 'syringe',
            },
            {
                name: 'Farmacia e inventario pet shop',
                description:
                    'Control de medicamentos, insumos médicos y productos de venta con registro de entradas, salidas y alertas de vencimiento.',
                icon: 'pill',
            },
            {
                name: 'Caja y cobranzas',
                description:
                    'Registro ágil de atenciones y ventas, soporte para efectivo, tarjetas, Yape/Plin y control de saldos pendientes.',
                icon: 'wallet',
            },
            {
                name: 'Seguimiento de internamiento',
                description:
                    'Notas por turno, medicación aplicada y evolución diaria para pacientes en observación.',
                icon: 'heart-pulse',
            },
        ],
        workflowSteps: [
            {
                title: 'Recepción',
                description:
                    'Registro rápido del propietario y selección de la ficha de su mascota.',
            },
            {
                title: 'Atención médica',
                description:
                    'Actualización del diagnóstico, tratamiento y peso directo en el historial clínico.',
            },
            {
                title: 'Farmacia y caja',
                description:
                    'Descuento automático de medicamentos aplicados y emisión del cobro al cliente.',
            },
            {
                title: 'Continuidad',
                description:
                    'Programación de la siguiente vacuna o control con recordatorio automático.',
            },
        ],
        dashboardSpecs: [
            {
                label: 'Vista principal',
                detail: 'Citas del día, pacientes en atención, ingresos diarios y alertas urgentes.',
                icon: 'layout-dashboard',
            },
            {
                label: 'Alertas inteligentes',
                detail: 'Avisos tempranos de medicamentos por vencer, stock bajo y citas por confirmar.',
                icon: 'bell-ring',
            },
            {
                label: 'Roles y permisos',
                detail: 'Accesos separados para Administrador, Veterinario y Recepción/Caja.',
                icon: 'shield',
            },
            {
                label: 'Reportes y acceso',
                detail: 'Resumen de ingresos por tipo de servicio, historial exportable por paciente y uso cómodo desde computadora o tablet.',
                icon: 'bar-chart',
            },
        ],
    },
    'auto-shops': {
        id: 'auto-shops',
        tabLabel: 'TALLERES MECÁNICOS',
        sectorTag: 'Talleres mecánicos',
        heading: 'Panel de control para talleres mecánicos',
        whatsappLabel: 'Talleres mecánicos',
        focusSummary:
            'Elimina el desorden de cuadernos y órdenes perdidas controlando cada vehículo desde su ingreso hasta la entrega, junto con el stock real de repuestos, la mano de obra y la caja diaria.',
        previewImageSrc: '/images/sector-auto-repair.webp',
        previewImageAlt:
            'Sistema administrativo para talleres mecánicos con seguimiento de clientes, vehículos y citas',
        previewImagePositionClass: 'object-center',
        accent: {
            accentHex: '#F59E0B',
            ambientGlow:
                'radial-gradient(ellipse 85% 60% at 12% 0%, rgba(245, 158, 11, 0.14), transparent 70%)',
            topHairline:
                'linear-gradient(90deg, rgba(245, 158, 11, 0.72), rgba(245, 158, 11, 0.12) 55%, transparent)',
            textClass: 'text-amber-300',
            barClass: 'bg-amber-400',
            borderHoverClass: 'hover:border-amber-400/40',
            leftBorderClass: 'border-l-amber-400/75',
            ctaClass:
                'bg-[#F8FAFC] text-[#05080F] hover:bg-amber-300 focus-visible:outline-amber-300',
        },
        modules: [
            {
                name: 'Ingreso de vehículos y checklist',
                description:
                    'Ficha por placa, kilometraje, datos del cliente y checklist visual rápido de recepción (estado exterior, nivel de combustible, accesorios y observaciones).',
                icon: 'clipboard-check',
            },
            {
                name: 'Órdenes de trabajo por etapas',
                description:
                    'Control visual del avance de cada vehículo (En diagnóstico, Esperando repuesto, En reparación, Listo para entrega, Entregado).',
                icon: 'wrench',
            },
            {
                name: 'Cotizaciones convertibles',
                description:
                    'Presupuestos detallados de repuestos y mano de obra que se convierten en orden de trabajo con un clic al ser aprobados.',
                icon: 'file-check',
            },
            {
                name: 'Inventario de repuestos',
                description:
                    'Control de existencias, precios de compra y venta, alertas de stock mínimo y descuento automático por cada orden atendida.',
                icon: 'cog',
            },
            {
                name: 'Catálogo de mano de obra',
                description:
                    'Lista estandarizada de servicios frecuentes y tarifas para cotizar más rápido y sin errores.',
                icon: 'list-checks',
            },
            {
                name: 'Pagos parciales y caja',
                description:
                    'Control de adelantos, saldos pendientes por vehículo y cierre de caja diario por método de pago.',
                icon: 'credit-card',
            },
            {
                name: 'Notificaciones al cliente',
                description:
                    'Avisos por WhatsApp cuando el vehículo está listo y recordatorios automáticos para el próximo mantenimiento preventivo.',
                icon: 'message-square',
            },
        ],
        workflowSteps: [
            {
                title: 'Recepción',
                description:
                    'Registro por placa, cliente y checklist rápido de ingreso.',
            },
            {
                title: 'Diagnóstico y cotización',
                description:
                    'Detalle de fallas, repuestos y mano de obra para aprobación del cliente.',
            },
            {
                title: 'Ejecución en taller',
                description:
                    'Asignación de mecánico, cambio de estados y descuento de repuestos usados.',
            },
            {
                title: 'Entrega y retorno',
                description:
                    'Cobro final, cierre de orden y programación del recordatorio de futuro mantenimiento.',
            },
        ],
        dashboardSpecs: [
            {
                label: 'Vista principal',
                detail: 'Tablero en vivo de vehículos dentro del taller, entregas programadas y caja del día.',
                icon: 'layout-dashboard',
            },
            {
                label: 'Trazabilidad total',
                detail: 'Historial técnico completo por placa con cada reparación y repuesto instalado anteriormente.',
                icon: 'history',
            },
            {
                label: 'Roles y permisos',
                detail: 'Perfiles diferenciados para Administrador, Mecánico y Recepción/Caja.',
                icon: 'user-cog',
            },
            {
                label: 'Reportes y acceso',
                detail: 'Balance de ingresos por mano de obra vs. repuestos, control de cuentas por cobrar, exportación de reportes y acceso desde PC, laptop o celular.',
                icon: 'monitor-smartphone',
            },
        ],
    },
    retail: {
        id: 'retail',
        tabLabel: 'COMERCIOS',
        sectorTag: 'Comercios y punto de venta',
        heading: 'Panel de control para comercios y puntos de venta',
        whatsappLabel: 'Comercios',
        focusSummary:
            'Diseñado para negocios con movimiento constante de productos que necesitan vender con rapidez, evitar quiebres de inventario y conocer con exactitud sus ventas y ganancias diarias.',
        previewImageSrc: '/images/sector-retail.webp',
        previewImageAlt:
            'Plataforma digital para comercios y puntos de venta con control de ventas e inventario en vivo',
        previewImagePositionClass: 'object-center',
        accent: {
            accentHex: '#38BDF8',
            ambientGlow:
                'radial-gradient(ellipse 85% 60% at 12% 0%, rgba(56, 189, 248, 0.15), transparent 70%)',
            topHairline:
                'linear-gradient(90deg, rgba(56, 189, 248, 0.75), rgba(56, 189, 248, 0.12) 55%, transparent)',
            textClass: 'text-sky-300',
            barClass: 'bg-sky-400',
            borderHoverClass: 'hover:border-sky-400/40',
            leftBorderClass: 'border-l-sky-400/75',
            ctaClass:
                'bg-[#F8FAFC] text-[#05080F] hover:bg-sky-300 focus-visible:outline-sky-300',
        },
        modules: [
            {
                name: 'Punto de venta ágil (POS)',
                description:
                    'Registro rápido de ventas por nombre, categoría o código, cálculo automático de vuelto y emisión ordenada de comprobantes internos o boletas.',
                icon: 'scan-barcode',
            },
            {
                name: 'Inventario en tiempo real',
                description:
                    'Descuento inmediato al vender, alertas de stock mínimo, control de mermas y registro de ajustes.',
                icon: 'boxes',
            },
            {
                name: 'Compras y proveedores',
                description:
                    'Directorio de proveedores, ingreso de mercadería por factura o guía e historial de costos de compra.',
                icon: 'truck',
            },
            {
                name: 'Control de caja por turno',
                description:
                    'Apertura, arqueo y cierre diferenciando efectivo, tarjetas, transferencias y Yape/Plin, además de registro de gastos de caja chica.',
                icon: 'banknote',
            },
            {
                name: 'Catálogo administrable',
                description:
                    'Gestión de productos, categorías, precios por mayor/menor, combos y promociones vigentes.',
                icon: 'tags',
            },
            {
                name: 'Clientes frecuentes y créditos',
                description:
                    'Historial de compras por cliente y control ordenado de saldos a crédito o cuentas pendientes.',
                icon: 'users',
            },
        ],
        workflowSteps: [
            {
                title: 'Apertura',
                description:
                    'Inicio de turno con monto base de caja registrado.',
            },
            {
                title: 'Venta rápida',
                description:
                    'Registro de productos y medio de pago con actualización instantánea del stock.',
            },
            {
                title: 'Reposición',
                description:
                    'Revisión de alertas de productos agotándose y registro de nuevas compras.',
            },
            {
                title: 'Cierre',
                description:
                    'Arqueo de caja automático comparando lo vendido frente a lo recaudado.',
            },
        ],
        dashboardSpecs: [
            {
                label: 'Vista principal',
                detail: 'Ventas del día, semana y mes, ticket promedio y comparativa de movimientos.',
                icon: 'layout-dashboard',
            },
            {
                label: 'Análisis comercial',
                detail: 'Ranking de productos más vendidos, artículos de baja rotación y márgenes por categoría.',
                icon: 'bar-chart',
            },
            {
                label: 'Roles y auditoría',
                detail: 'Permisos separados para Dueño, Cajero y Almacén, con registro de descuentos o anulaciones.',
                icon: 'shield',
            },
            {
                label: 'Reportes y acceso',
                detail: 'Reportes descargables de ventas, inventario valorizado y soporte para uno o varios puntos de caja.',
                icon: 'file-bar-chart',
            },
        ],
    },
    services: {
        id: 'services',
        tabLabel: 'SERVICIOS',
        sectorTag: 'Servicios profesionales',
        heading: 'Panel de control para empresas de servicios',
        whatsappLabel: 'Servicios',
        focusSummary:
            'Pensado para consultorios, estudios, agencias, centros deportivos o empresas de atención al cliente que necesitan orden total en su agenda, seguimiento de servicios y control de cobranzas.',
        previewImageSrc: '/images/sector-services.webp',
        previewImageAlt:
            'Especialista presentando una plataforma web de servicios profesionales en una tableta',
        previewImagePositionClass: 'object-[center_22%]',
        accent: {
            accentHex: '#818CF8',
            ambientGlow:
                'radial-gradient(ellipse 85% 60% at 12% 0%, rgba(129, 140, 248, 0.16), transparent 70%)',
            topHairline:
                'linear-gradient(90deg, rgba(129, 140, 248, 0.72), rgba(129, 140, 248, 0.12) 55%, transparent)',
            textClass: 'text-indigo-300',
            barClass: 'bg-indigo-400',
            borderHoverClass: 'hover:border-indigo-400/40',
            leftBorderClass: 'border-l-indigo-400/75',
            ctaClass:
                'bg-[#F8FAFC] text-[#05080F] hover:bg-indigo-300 focus-visible:outline-indigo-300',
        },
        modules: [
            {
                name: 'Gestión de clientes (CRM operativo)',
                description:
                    'Base centralizada con datos de contacto, historial completo de servicios contratados, notas internas y preferencias.',
                icon: 'contact-round',
            },
            {
                name: 'Agenda y reservas',
                description:
                    'Calendario organizado por horarios, ambientes o profesionales asignados para evitar cruces y tiempos muertos.',
                icon: 'calendar-days',
            },
            {
                name: 'Cotizaciones y seguimiento',
                description:
                    'Control de propuestas enviadas, servicios aprobados y estado de avance de cada atención o proyecto.',
                icon: 'briefcase',
            },
            {
                name: 'Tarifas flexibles',
                description:
                    'Configuración de precios por hora, paquete, horario especial (ej. diurno/nocturno) o tarifa fija.',
                icon: 'sliders',
            },
            {
                name: 'Cobranzas y saldos',
                description:
                    'Registro de adelantos, cuotas, pagos validados (efectivo, transferencia, Yape/Plin) y alertas de pagos pendientes.',
                icon: 'receipt-text',
            },
            {
                name: 'Recordatorios automáticos',
                description:
                    'Avisos previos de cita o reserva por WhatsApp para reducir inasistencias.',
                icon: 'send',
            },
        ],
        workflowSteps: [
            {
                title: 'Solicitud o reserva',
                description:
                    'Registro del cliente y separación del horario o servicio requerido.',
            },
            {
                title: 'Asignación',
                description:
                    'Confirmación del responsable, ambiente o fecha de ejecución.',
            },
            {
                title: 'Ejecución',
                description:
                    'Seguimiento del estado del servicio hasta su finalización conforme.',
            },
            {
                title: 'Cierre y cobro',
                description:
                    'Validación del pago, actualización de historial y programación de nuevas citas.',
            },
        ],
        dashboardSpecs: [
            {
                label: 'Vista principal',
                detail: 'Calendario operativo del día, servicios en curso y pagos por confirmar.',
                icon: 'layout-dashboard',
            },
            {
                label: 'Control de rendimiento',
                detail: 'Nivel de ocupación por horario o profesional e ingresos segmentados por tipo de servicio.',
                icon: 'activity',
            },
            {
                label: 'Roles y permisos',
                detail: 'Accesos diferenciados para Administración, Coordinación y Equipo operativo.',
                icon: 'user-cog',
            },
            {
                label: 'Reportes y acceso',
                detail: 'Historial detallado por cliente, balance de ingresos y gastos operativos, reportes descargables y uso fluido desde PC o móvil.',
                icon: 'monitor-smartphone',
            },
        ],
    },
    ventures: {
        id: 'ventures',
        tabLabel: 'EMPRENDIMIENTOS',
        sectorTag: 'Emprendimientos en crecimiento',
        heading: 'Panel de control para emprendimientos en crecimiento',
        whatsappLabel: 'Emprendimientos',
        focusSummary:
            'Una estructura ordenada y práctica para negocios en crecimiento que hoy manejan pedidos entre chats y apuntes sueltos, permitiéndoles profesionalizar su control desde el primer día.',
        previewImageSrc: '/images/sector-startups.webp',
        previewImageAlt:
            'Mosaico visual de marcas comerciales representando la proyección de emprendimientos en crecimiento',
        previewImagePositionClass: 'object-center',
        accent: {
            accentHex: '#34D399',
            ambientGlow:
                'radial-gradient(ellipse 85% 60% at 12% 0%, rgba(52, 211, 153, 0.14), transparent 70%)',
            topHairline:
                'linear-gradient(90deg, rgba(52, 211, 153, 0.72), rgba(52, 211, 153, 0.12) 55%, transparent)',
            textClass: 'text-emerald-300',
            barClass: 'bg-emerald-400',
            borderHoverClass: 'hover:border-emerald-400/40',
            leftBorderClass: 'border-l-emerald-400/75',
            ctaClass:
                'bg-[#F8FAFC] text-[#05080F] hover:bg-emerald-300 focus-visible:outline-emerald-300',
        },
        modules: [
            {
                name: 'Gestión centralizada de pedidos',
                description:
                    'Seguimiento claro de cada pedido por estado (Nuevo, Confirmado, En preparación, En camino, Entregado).',
                icon: 'shopping-bag',
            },
            {
                name: 'Base de clientes',
                description:
                    'Registro automático de compradores con historial de pedidos, dirección de entrega y datos de contacto.',
                icon: 'user-check',
            },
            {
                name: 'Catálogo administrable',
                description:
                    'Organización de productos o servicios con precios, variantes y disponibilidad actualizada en segundos.',
                icon: 'layers',
            },
            {
                name: 'Validación de pagos',
                description:
                    'Control ordenado de abonos por Yape, Plin, transferencias o contraentrega con referencia de operación.',
                icon: 'shield-check',
            },
            {
                name: 'Flujo de caja diario',
                description:
                    'Registro simple de ingresos, compras de insumos, costos de envío y ganancia neta real.',
                icon: 'trending-up',
            },
            {
                name: 'Control básico de stock',
                description:
                    'Descuento automático al confirmar pedidos para evitar vender productos sin existencias.',
                icon: 'box',
            },
        ],
        workflowSteps: [
            {
                title: 'Registro',
                description:
                    'Ingreso rápido del pedido recibido por redes sociales o WhatsApp.',
            },
            {
                title: 'Validación',
                description:
                    'Confirmación del pago o adelanto y actualización del estado.',
            },
            {
                title: 'Despacho',
                description:
                    'Preparación del pedido y seguimiento hasta la entrega al cliente.',
            },
            {
                title: 'Balance',
                description:
                    'Actualización automática del inventario y de las ganancias del día.',
            },
        ],
        dashboardSpecs: [
            {
                label: 'Vista principal',
                detail: 'Pedidos pendientes de atención, ventas del día/mes y saldo neto disponible.',
                icon: 'layout-dashboard',
            },
            {
                label: 'Alertas prácticas',
                detail: 'Avisos de pedidos por despachar, pagos por verificar y productos con pocas unidades.',
                icon: 'bell-ring',
            },
            {
                label: 'Simplicidad y escala',
                detail: 'Interfaz limpia pensada para manejarse sin curva de aprendizaje, lista para añadir más usuarios o módulos cuando el negocio crezca.',
                icon: 'sparkles',
            },
            {
                label: 'Acceso multidispositivo',
                detail: '100 % operable desde el celular en movimiento o desde laptop en escritorio, con reportes claros descargables.',
                icon: 'monitor-smartphone',
            },
        ],
    },
};

let cachedDisplayTransitionSupport: boolean | undefined;

function canTransitionDisplay(): boolean {
    if (cachedDisplayTransitionSupport !== undefined) {
        return cachedDisplayTransitionSupport;
    }

    if (
        typeof window === 'undefined' ||
        !window.CSS?.supports?.('transition-behavior', 'allow-discrete') ||
        !document.body
    ) {
        return false;
    }

    const probe = document.createElement('div');
    probe.style.cssText =
        'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    void window.getComputedStyle(probe).display;
    probe.style.display = 'none';
    cachedDisplayTransitionSupport =
        window.getComputedStyle(probe).display === 'block';
    probe.remove();

    return cachedDisplayTransitionSupport;
}

function supportsTopLayerExit(): boolean {
    if (typeof window === 'undefined') {
        return false;
    }

    return (
        Boolean(window.CSS?.supports?.('overlay', 'auto')) &&
        canTransitionDisplay()
    );
}

async function closeTopLayerDialog(dialog: HTMLDialogElement): Promise<void> {
    if (!dialog.open) {
        return;
    }

    if (!supportsTopLayerExit()) {
        dialog.setAttribute('data-closing', '');
        const animations = dialog.getAnimations({ subtree: true });

        if (animations.length > 0) {
            await Promise.race([
                Promise.allSettled(animations.map((anim) => anim.finished)),
                new Promise((resolve) => window.setTimeout(resolve, 400)),
            ]);
        }

        if (!dialog.hasAttribute('data-closing')) {
            return;
        }

        dialog.removeAttribute('data-closing');
    }

    if (dialog.open) {
        dialog.close();
    }
}

function formatIndex(index: number): string {
    return String(index + 1).padStart(2, '0');
}

function renderIconGeometry(name: SectorIconName) {
    switch (name) {
        case 'stethoscope':
            return (
                <>
                    <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" />
                    <path d="M8 15v1a6 6 0 0 0 6 6 6 6 0 0 0 6-6v-4" />
                    <circle cx="20" cy="10" r="2" />
                </>
            );
        case 'calendar-clock':
            return (
                <>
                    <path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5" />
                    <path d="M16 2v4M8 2v4M3 10h5" />
                    <circle cx="16" cy="16" r="6" />
                    <path d="M16 14v2.2l1.6 1" />
                </>
            );
        case 'syringe':
            return (
                <>
                    <path d="m18 2 4 4" />
                    <path d="m17 7 3-3" />
                    <path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5" />
                    <path d="m9 11 4 4" />
                    <path d="m5 19-3 3" />
                    <path d="m14 4 6 6" />
                </>
            );
        case 'pill':
            return (
                <>
                    <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
                    <path d="m8.5 8.5 7 7" />
                </>
            );
        case 'wallet':
            return (
                <>
                    <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
                    <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
                </>
            );
        case 'heart-pulse':
            return (
                <>
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    <path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
                </>
            );
        case 'clipboard-check':
            return (
                <>
                    <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
                    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                    <path d="m9 14 2 2 4-4" />
                </>
            );
        case 'wrench':
            return (
                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" />
            );
        case 'file-check':
            return (
                <>
                    <path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4" />
                    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                    <path d="m3 15 2 2 4-4" />
                </>
            );
        case 'cog':
            return (
                <>
                    <path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z" />
                    <path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
                    <path d="M12 2v2M12 22v-2M17 20.66l-1-1.73M11 10.27 7 3.34M20.66 17l-1.73-1M3.34 7l1.73 1M14 12h8M2 12h2M20.66 7l-1.73 1M3.34 17l1.73-1M17 3.34l-1 1.73M11 13.73 7 20.66" />
                </>
            );
        case 'list-checks':
            return (
                <>
                    <path d="m3 17 2 2 4-4" />
                    <path d="m3 7 2 2 4-4" />
                    <path d="M13 6h8M13 12h8M13 18h8" />
                </>
            );
        case 'credit-card':
            return (
                <>
                    <rect width="20" height="14" x="2" y="5" rx="2" />
                    <line x1="2" x2="22" y1="10" y2="10" />
                </>
            );
        case 'message-square':
            return (
                <>
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z" />
                    <path d="M8 10h.01M12 10h.01M16 10h.01" />
                </>
            );
        case 'scan-barcode':
            return (
                <>
                    <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
                    <path d="M8 7v10M12 7v10M17 7v10" />
                </>
            );
        case 'boxes':
            return (
                <>
                    <path d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z" />
                    <path d="m7 16.5-4.74-2.85M7 16.5l5-3M7 16.5v5.17" />
                    <path d="M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z" />
                    <path d="m17 16.5-5-3M17 16.5l4.74-2.85M17 16.5v5.17" />
                    <path d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z" />
                    <path d="M12 8 7.26 5.15M12 8l4.74-2.85M12 13.5V8" />
                </>
            );
        case 'truck':
            return (
                <>
                    <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
                    <path d="M15 18H9" />
                    <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
                    <circle cx="17" cy="18" r="2" />
                    <circle cx="7" cy="18" r="2" />
                </>
            );
        case 'banknote':
            return (
                <>
                    <rect width="20" height="12" x="2" y="6" rx="2" />
                    <circle cx="12" cy="12" r="2" />
                    <path d="M6 12h.01M18 12h.01" />
                </>
            );
        case 'tags':
            return (
                <>
                    <path d="m15 5 6.3 6.3a2.4 2.4 0 0 1 0 3.4L17 19" />
                    <path d="M9.586 5.586A2 2 0 0 0 8.172 5H3a1 1 0 0 0-1 1v5.172a2 2 0 0 0 .586 1.414L8.29 18.29a2.426 2.426 0 0 0 3.42 0l3.58-3.58a2.426 2.426 0 0 0 0-3.42Z" />
                    <circle cx="6.5" cy="9.5" r=".5" fill="currentColor" />
                </>
            );
        case 'users':
            return (
                <>
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </>
            );
        case 'contact-round':
            return (
                <>
                    <path d="M16 2v2M8 2v2" />
                    <path d="M17.915 22a6 6 0 0 0-12 0" />
                    <circle cx="12" cy="12" r="4" />
                    <rect width="18" height="18" x="3" y="4" rx="2" />
                </>
            );
        case 'calendar-days':
            return (
                <>
                    <path d="M8 2v4M16 2v4" />
                    <rect width="18" height="18" x="3" y="4" rx="2" />
                    <path d="M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01" />
                </>
            );
        case 'briefcase':
            return (
                <>
                    <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                    <rect width="20" height="14" x="2" y="6" rx="2" />
                </>
            );
        case 'sliders':
            return (
                <>
                    <line x1="21" x2="14" y1="4" y2="4" />
                    <line x1="10" x2="3" y1="4" y2="4" />
                    <line x1="21" x2="12" y1="12" y2="12" />
                    <line x1="8" x2="3" y1="12" y2="12" />
                    <line x1="21" x2="16" y1="20" y2="20" />
                    <line x1="12" x2="3" y1="20" y2="20" />
                    <line x1="14" x2="14" y1="2" y2="6" />
                    <line x1="8" x2="8" y1="10" y2="14" />
                    <line x1="16" x2="16" y1="18" y2="22" />
                </>
            );
        case 'receipt-text':
            return (
                <>
                    <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" />
                    <path d="M14 8H8M16 12H8M13 16H8" />
                </>
            );
        case 'send':
            return (
                <>
                    <path d="m22 2-7 20-4-9-9-4Z" />
                    <path d="M22 2 11 13" />
                </>
            );
        case 'shopping-bag':
            return (
                <>
                    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                    <path d="M3 6h18" />
                    <path d="M16 10a4 4 0 0 1-8 0" />
                </>
            );
        case 'user-check':
            return (
                <>
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <polyline points="16 11 18 13 22 9" />
                </>
            );
        case 'layers':
            return (
                <>
                    <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
                    <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
                    <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
                </>
            );
        case 'shield-check':
            return (
                <>
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1Z" />
                    <path d="m9 12 2 2 4-4" />
                </>
            );
        case 'trending-up':
            return (
                <>
                    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                    <polyline points="16 7 22 7 22 13" />
                </>
            );
        case 'box':
            return (
                <>
                    <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                    <path d="m3.3 7 8.7 5 8.7-5" />
                    <path d="M12 22V12" />
                </>
            );
        case 'layout-dashboard':
            return (
                <>
                    <rect width="7" height="9" x="3" y="3" rx="1" />
                    <rect width="7" height="5" x="14" y="3" rx="1" />
                    <rect width="7" height="9" x="14" y="12" rx="1" />
                    <rect width="7" height="5" x="3" y="16" rx="1" />
                </>
            );
        case 'bell-ring':
            return (
                <>
                    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
                    <path d="M4 2C2.8 3.7 2 5.7 2 8M22 8c0-2.3-.8-4.3-2-6" />
                </>
            );
        case 'shield':
            return (
                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1Z" />
            );
        case 'bar-chart':
            return (
                <>
                    <path d="M3 3v18h18" />
                    <path d="M18 17V9M13 17V5M8 17v-3" />
                </>
            );
        case 'history':
            return (
                <>
                    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                    <path d="M3 3v5h5" />
                    <path d="M12 7v5l4 2" />
                </>
            );
        case 'user-cog':
            return (
                <>
                    <circle cx="9" cy="7" r="4" />
                    <path d="M10 15H6a4 4 0 0 0-4 4v2" />
                    <circle cx="18" cy="15" r="3" />
                    <path d="m21.7 16.4-.9-.3M15.2 13.9l-.9-.3M16.6 18.7l.3-.9M19.1 12.2l.3-.9M19.6 18.7l-.4-1M16.8 12.3l-.4-1M14.3 16.6l1-.4M20.7 13.8l1-.4" />
                </>
            );
        case 'monitor-smartphone':
            return (
                <>
                    <path d="M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8" />
                    <path d="M10 19v-3.96 3.15" />
                    <path d="M7 19h5" />
                    <rect width="6" height="10" x="16" y="12" rx="2" />
                </>
            );
        case 'file-bar-chart':
            return (
                <>
                    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                    <path d="M8 18v-1M12 18v-6M16 18v-3" />
                </>
            );
        case 'activity':
            return <path d="M22 12h-4l-3 9L9 3l-3 9H2" />;
        case 'sparkles':
            return (
                <>
                    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
                    <path d="M5 3v4M19 17v4M3 5h4M17 19h4" />
                </>
            );
    }
}

function SectorMinimalIcon({
    name,
    className,
}: {
    name: SectorIconName;
    className?: string;
}) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.65}
            strokeLinecap="round"
            strokeLinejoin="round"
            className={cn('h-[18px] w-[18px] shrink-0', className)}
        >
            {renderIconGeometry(name)}
        </svg>
    );
}

function ArrowRightIcon() {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:translate-x-0.5"
        >
            <path
                d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

function CloseIcon() {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            className="h-4 w-4 shrink-0"
        >
            <path
                d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
            />
        </svg>
    );
}

export function SectorDetailModal({
    sectorId,
    contact,
    onClose,
}: SectorDetailModalProps) {
    const [displayedSectorId, setDisplayedSectorId] = useState<SectorId>(
        sectorId ?? 'veterinaries',
    );
    const [activeSectionKey, setActiveSectionKey] = useState<
        'modules' | 'workflow' | 'specs'
    >('modules');

    const dialogRef = useRef<HTMLDialogElement | null>(null);
    const closeButtonDesktopRef = useRef<HTMLButtonElement | null>(null);
    const closeButtonMobileRef = useRef<HTMLButtonElement | null>(null);
    const mobileScrollRef = useRef<HTMLDivElement | null>(null);
    const desktopRightScrollRef = useRef<HTMLDivElement | null>(null);
    const desktopLeftScrollRef = useRef<HTMLDivElement | null>(null);
    const modulesAnchorRef = useRef<HTMLElement | null>(null);
    const workflowAnchorRef = useRef<HTMLElement | null>(null);
    const specsAnchorRef = useRef<HTMLElement | null>(null);

    const titleId = useId();
    const summaryId = useId();

    const resetScrollPositions = useCallback(() => {
        if (mobileScrollRef.current) {
            mobileScrollRef.current.scrollTop = 0;
        }

        if (desktopRightScrollRef.current) {
            desktopRightScrollRef.current.scrollTop = 0;
        }

        if (desktopLeftScrollRef.current) {
            desktopLeftScrollRef.current.scrollTop = 0;
        }

        setActiveSectionKey('modules');
    }, []);

    const requestDismiss = useCallback(() => {
        const dialog = dialogRef.current;

        if (!dialog || !dialog.open) {
            onClose();

            return;
        }

        void closeTopLayerDialog(dialog);
    }, [onClose]);

    useEffect(() => {
        const dialog = dialogRef.current;

        if (!dialog) {
            return;
        }

        if (sectorId !== null) {
            setDisplayedSectorId(sectorId);
            dialog.removeAttribute('data-closing');

            if (!dialog.open) {
                dialog.showModal();
            }

            resetScrollPositions();

            const frameId = window.requestAnimationFrame(() => {
                resetScrollPositions();

                const isDesktop = window.matchMedia(
                    '(min-width: 1024px)',
                ).matches;
                const focusTarget = isDesktop
                    ? closeButtonDesktopRef.current
                    : closeButtonMobileRef.current;

                focusTarget?.focus({ preventScroll: true });
            });

            return () => {
                window.cancelAnimationFrame(frameId);
            };
        }

        if (dialog.open) {
            void closeTopLayerDialog(dialog);
        }
    }, [sectorId, resetScrollPositions]);

    useEffect(() => {
        const dialog = dialogRef.current;

        if (!dialog) {
            return;
        }

        function handleClose() {
            if (!dialog) {
                return;
            }

            dialog.returnValue = '';
            onClose();
        }

        function handleCancel(event: Event) {
            if (!dialog || supportsTopLayerExit()) {
                return;
            }

            event.preventDefault();
            void closeTopLayerDialog(dialog);
        }

        dialog.addEventListener('close', handleClose);
        dialog.addEventListener('cancel', handleCancel);

        // Fallback light-dismiss for browsers without native <dialog closedby="any">
        let cleanupFallback: (() => void) | undefined;

        if (
            typeof HTMLDialogElement !== 'undefined' &&
            !('closedBy' in HTMLDialogElement.prototype)
        ) {
            let pressedOutside = false;

            const isOutside = (event: PointerEvent): boolean => {
                const rect = dialog.getBoundingClientRect();

                return (
                    event.clientX < rect.left ||
                    event.clientX > rect.right ||
                    event.clientY < rect.top ||
                    event.clientY > rect.bottom
                );
            };

            const handlePointerDown = (event: PointerEvent) => {
                pressedOutside = isOutside(event);
            };

            const handlePointerUp = (event: PointerEvent) => {
                if (pressedOutside && isOutside(event)) {
                    void closeTopLayerDialog(dialog);
                }

                pressedOutside = false;
            };

            dialog.addEventListener('pointerdown', handlePointerDown);
            dialog.addEventListener('pointerup', handlePointerUp);

            cleanupFallback = () => {
                dialog.removeEventListener('pointerdown', handlePointerDown);
                dialog.removeEventListener('pointerup', handlePointerUp);
            };
        }

        return () => {
            dialog.removeEventListener('close', handleClose);
            dialog.removeEventListener('cancel', handleCancel);
            cleanupFallback?.();
        };
    }, [onClose]);

    const handleRightColumnScroll = useCallback(() => {
        const container = desktopRightScrollRef.current;

        if (!container) {
            return;
        }

        const scrollOffset = container.scrollTop + 64;
        const specsTop = specsAnchorRef.current?.offsetTop ?? Infinity;
        const workflowTop = workflowAnchorRef.current?.offsetTop ?? Infinity;

        if (
            scrollOffset >= specsTop ||
            container.scrollTop + container.clientHeight >=
                container.scrollHeight - 24
        ) {
            setActiveSectionKey('specs');
        } else if (scrollOffset >= workflowTop) {
            setActiveSectionKey('workflow');
        } else {
            setActiveSectionKey('modules');
        }
    }, []);

    const scrollToSection = useCallback(
        (key: 'modules' | 'workflow' | 'specs') => {
            setActiveSectionKey(key);

            const targetMap = {
                modules: modulesAnchorRef.current,
                workflow: workflowAnchorRef.current,
                specs: specsAnchorRef.current,
            } as const;

            const target = targetMap[key];
            const container = desktopRightScrollRef.current;

            if (!target || !container) {
                return;
            }

            const topOffset = Math.max(0, target.offsetTop - 24);
            const prefersReducedMotion = window.matchMedia(
                '(prefers-reduced-motion: reduce)',
            ).matches;

            container.scrollTo({
                top: topOffset,
                behavior: prefersReducedMotion ? 'auto' : 'smooth',
            });
        },
        [],
    );

    const spec = SECTOR_DETAIL_SPECS[displayedSectorId];
    const customWhatsAppMessage = `Hola CODEXAL, me interesa conocer más sobre el panel de control para ${spec.whatsappLabel}.`;
    const whatsappHref = buildWhatsAppUrl(
        contact.whatsapp,
        customWhatsAppMessage,
    );
    const decodedEmail =
        !whatsappHref && contact.emailParts
            ? decodeProtectedEmail(contact.emailParts)
            : null;
    const fallbackGmailHref = decodedEmail
        ? `https://mail.google.com/mail/?view=cm&fs=1&to=${decodedEmail}&su=${encodeURIComponent(`Consulta sobre panel para ${spec.whatsappLabel}`)}`
        : null;
    const ctaHref = whatsappHref ?? fallbackGmailHref;

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby={titleId}
            aria-describedby={summaryId}
            {...({ closedby: 'any' } as Record<string, string>)}
            className="sector-detail-dialog"
        >
            <div className="relative flex w-full flex-col overflow-hidden rounded-[1.25rem] border border-white/12 bg-[#060A12]/96 text-[#F8FAFC] shadow-[0_32px_100px_rgba(0,0,0,0.85)] backdrop-blur-2xl lg:h-full lg:flex-row">
                {/* Sector-tinted top accent hairline */}
                <div
                    aria-hidden="true"
                    style={{ background: spec.accent.topHairline }}
                    className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px"
                />

                {/* Mobile & tablet compact header */}
                <div className="flex shrink-0 items-center justify-between gap-4 border-b border-white/10 bg-[#060A12]/95 px-5 py-3.5 backdrop-blur-xl lg:hidden">
                    <div className="flex min-w-0 items-center gap-2.5">
                        <span
                            aria-hidden="true"
                            className={cn(
                                'h-2 w-2 shrink-0 rounded-full',
                                spec.accent.barClass,
                            )}
                        />
                        <span
                            className={cn(
                                'truncate font-mono text-xs tracking-[0.14em] uppercase',
                                spec.accent.textClass,
                            )}
                        >
                            {spec.tabLabel}
                        </span>
                    </div>

                    <button
                        ref={closeButtonMobileRef}
                        type="button"
                        onClick={requestDismiss}
                        aria-label="Cerrar ventana de especificaciones"
                        className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-[#CBD5E1] transition-[background-color,border-color,color] duration-200 hover:border-white/30 hover:bg-white/[0.09] hover:text-[#F8FAFC]"
                    >
                        <CloseIcon />
                    </button>
                </div>

                {/* Unified fluid body: single scroller on mobile/tablet, Split Showcase on lg+ */}
                <div
                    ref={mobileScrollRef}
                    className="sector-modal-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain lg:flex lg:flex-row lg:overflow-hidden"
                >
                    {/* Left showcase column (fixed on desktop) */}
                    <aside
                        ref={desktopLeftScrollRef}
                        style={{ backgroundImage: spec.accent.ambientGlow }}
                        className="sector-modal-scroll relative flex flex-col justify-between gap-6 border-b border-white/10 px-5 pt-6 pb-7 sm:px-7 lg:w-[42%] lg:shrink-0 lg:overflow-y-auto lg:overscroll-contain lg:border-r lg:border-b-0 lg:px-8 lg:py-8"
                    >
                        <div className="space-y-5">
                            <div className="hidden items-center gap-3 lg:flex">
                                <span
                                    aria-hidden="true"
                                    className={cn(
                                        'h-0.5 w-6 rounded-full',
                                        spec.accent.barClass,
                                    )}
                                />
                                <span
                                    className={cn(
                                        'font-mono text-xs tracking-[0.16em] uppercase',
                                        spec.accent.textClass,
                                    )}
                                >
                                    {spec.tabLabel}
                                </span>
                            </div>

                            <div>
                                <h1
                                    id={titleId}
                                    className="font-sans text-[1.45rem] leading-[1.2] font-normal tracking-[-0.02em] text-[#F8FAFC] sm:text-[1.65rem] xl:text-[1.8rem]"
                                >
                                    {spec.heading}
                                </h1>

                                <p
                                    id={summaryId}
                                    className="mt-3.5 max-w-[54ch] font-sans text-sm leading-relaxed font-light text-[#CBD5E1] sm:text-[0.9375rem]"
                                >
                                    {spec.focusSummary}
                                </p>
                            </div>

                            {/* Sector interface preview */}
                            <div className="overflow-hidden rounded-xl border border-white/12 bg-black/70">
                                <div className="relative aspect-[16/9] w-full overflow-hidden">
                                    <img
                                        src={spec.previewImageSrc}
                                        alt={spec.previewImageAlt}
                                        loading="eager"
                                        decoding="async"
                                        className={cn(
                                            'h-full w-full object-cover',
                                            spec.previewImagePositionClass,
                                        )}
                                    />
                                    <div
                                        aria-hidden="true"
                                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060A12]/70 via-transparent to-transparent"
                                    />
                                </div>
                            </div>

                            <div className="flex items-center justify-between border-t border-white/10 pt-4 font-mono text-xs text-[#94A3B8] tabular-nums">
                                <span>{spec.modules.length} módulos clave</span>
                                <span>4 etapas operativas</span>
                            </div>
                        </div>

                        {/* Desktop persistent CTA */}
                        {ctaHref && (
                            <div className="hidden pt-2 lg:block">
                                <a
                                    href={ctaHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Cotizar el panel de control para ${spec.whatsappLabel} por WhatsApp`}
                                    className={cn(
                                        'group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg px-5 py-3 font-sans text-sm font-medium tracking-[-0.01em] transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
                                        spec.accent.ctaClass,
                                    )}
                                >
                                    <span>Cotizar este panel por WhatsApp</span>
                                    <ArrowRightIcon />
                                </a>
                            </div>
                        )}
                    </aside>

                    {/* Right structured detail column */}
                    <div className="flex min-w-0 flex-1 flex-col lg:min-h-0 lg:overflow-hidden">
                        {/* Desktop sub-navigation & close bar */}
                        <div className="hidden shrink-0 items-center justify-between gap-4 border-b border-white/10 bg-[#060A12]/80 px-8 py-4 backdrop-blur-xl lg:flex">
                            <nav
                                aria-label="Secciones de la especificación"
                                className="flex items-center gap-6"
                            >
                                {(
                                    [
                                        { key: 'modules', label: 'Módulos' },
                                        {
                                            key: 'workflow',
                                            label: 'Flujo diario',
                                        },
                                        {
                                            key: 'specs',
                                            label: 'Especificaciones',
                                        },
                                    ] as const
                                ).map((item) => {
                                    const isCurrent =
                                        activeSectionKey === item.key;

                                    return (
                                        <button
                                            key={item.key}
                                            type="button"
                                            onClick={() =>
                                                scrollToSection(item.key)
                                            }
                                            className={cn(
                                                'relative cursor-pointer py-1.5 font-sans text-sm transition-colors duration-200',
                                                isCurrent
                                                    ? 'font-medium text-[#F8FAFC]'
                                                    : 'font-normal text-[#94A3B8] hover:text-[#F8FAFC]',
                                            )}
                                        >
                                            <span>{item.label}</span>
                                            <span
                                                aria-hidden="true"
                                                className={cn(
                                                    'absolute inset-x-0 -bottom-[17px] h-0.5 transition-opacity duration-200',
                                                    spec.accent.barClass,
                                                    isCurrent
                                                        ? 'opacity-100'
                                                        : 'opacity-0',
                                                )}
                                            />
                                        </button>
                                    );
                                })}
                            </nav>

                            <button
                                ref={closeButtonDesktopRef}
                                type="button"
                                onClick={requestDismiss}
                                aria-label="Cerrar ventana de especificaciones"
                                className={cn(
                                    'inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/12 bg-white/[0.03] text-[#CBD5E1] transition-[background-color,border-color,color] duration-200 hover:bg-white/[0.08] hover:text-[#F8FAFC]',
                                    spec.accent.borderHoverClass,
                                )}
                            >
                                <CloseIcon />
                            </button>
                        </div>

                        {/* Right column scrollable content */}
                        <div
                            ref={desktopRightScrollRef}
                            onScroll={handleRightColumnScroll}
                            className="sector-modal-scroll relative space-y-10 px-5 pt-7 pb-10 sm:px-7 lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:overscroll-contain lg:px-8 lg:pt-7 lg:pb-12"
                        >
                            {/* 1. Architectural numbered modules list */}
                            <section
                                ref={modulesAnchorRef}
                                aria-label="Módulos operativos incluidos"
                            >
                                <div className="flex items-baseline justify-between gap-4">
                                    <h2 className="font-sans text-lg font-medium tracking-[-0.015em] text-[#F8FAFC]">
                                        Módulos operativos incluidos
                                    </h2>
                                    <span className="shrink-0 font-mono text-xs whitespace-nowrap text-[#94A3B8] tabular-nums">
                                        {formatIndex(spec.modules.length - 1)}{' '}
                                        módulos
                                    </span>
                                </div>

                                <ol className="mt-4 divide-y divide-white/10 border-y border-white/10">
                                    {spec.modules.map((moduleItem, index) => (
                                        <li
                                            key={moduleItem.name}
                                            className="group -mx-2 rounded-lg px-2 py-4 transition-colors duration-200 hover:bg-white/[0.03] sm:py-4.5"
                                        >
                                            <div className="flex items-start gap-3.5 sm:gap-4">
                                                <span
                                                    className={cn(
                                                        'mt-0.5 w-6 shrink-0 font-mono text-xs tabular-nums opacity-80 transition-opacity duration-200 group-hover:opacity-100',
                                                        spec.accent.textClass,
                                                    )}
                                                >
                                                    {formatIndex(index)}
                                                </span>

                                                <SectorMinimalIcon
                                                    name={moduleItem.icon}
                                                    className={cn(
                                                        'mt-0.5 opacity-80 transition-opacity duration-200 group-hover:opacity-100',
                                                        spec.accent.textClass,
                                                    )}
                                                />

                                                <div className="min-w-0 flex-1">
                                                    <h3 className="font-sans text-[0.9375rem] leading-snug font-medium text-[#F8FAFC]">
                                                        {moduleItem.name}
                                                    </h3>
                                                    <p className="mt-1 font-sans text-sm leading-relaxed font-light text-[#94A3B8]">
                                                        {moduleItem.description}
                                                    </p>
                                                </div>
                                            </div>
                                        </li>
                                    ))}
                                </ol>
                            </section>

                            {/* 2. Daily operational 4-step workflow */}
                            <section
                                ref={workflowAnchorRef}
                                aria-label="Flujo de trabajo diario"
                            >
                                <h2 className="font-sans text-lg font-medium tracking-[-0.015em] text-[#F8FAFC]">
                                    Flujo de trabajo diario
                                </h2>

                                <ol className="mt-5 grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2">
                                    {spec.workflowSteps.map((step, index) => (
                                        <li
                                            key={step.title}
                                            className="relative border-t border-white/10 pt-4"
                                        >
                                            <div className="flex items-center gap-2.5">
                                                <span
                                                    aria-hidden="true"
                                                    className={cn(
                                                        'h-0.5 w-4 rounded-full',
                                                        spec.accent.barClass,
                                                    )}
                                                />
                                                <span
                                                    className={cn(
                                                        'font-mono text-xs tabular-nums',
                                                        spec.accent.textClass,
                                                    )}
                                                >
                                                    {formatIndex(index)}
                                                </span>
                                            </div>
                                            <h3 className="mt-2.5 font-sans text-[0.9375rem] font-medium text-[#F8FAFC]">
                                                {step.title}
                                            </h3>
                                            <p className="mt-1 font-sans text-sm leading-relaxed font-light text-[#94A3B8]">
                                                {step.description}
                                            </p>
                                        </li>
                                    ))}
                                </ol>
                            </section>

                            {/* 3. Dashboard specifications & customization scope */}
                            <section
                                ref={specsAnchorRef}
                                aria-label="Especificaciones del panel de control"
                                className="space-y-8"
                            >
                                <div>
                                    <h2 className="font-sans text-lg font-medium tracking-[-0.015em] text-[#F8FAFC]">
                                        Especificaciones del panel
                                    </h2>

                                    <dl className="mt-4 grid grid-cols-1 divide-y divide-white/10 border-y border-white/10 sm:grid-cols-2 sm:divide-y-0">
                                        {spec.dashboardSpecs.map(
                                            (item, index) => (
                                                <div
                                                    key={item.label}
                                                    className={cn(
                                                        'flex items-start gap-3.5 py-4 sm:py-5',
                                                        index % 2 === 1 &&
                                                            'sm:border-l sm:border-white/10 sm:pl-6',
                                                        index % 2 === 0 &&
                                                            'sm:pr-6',
                                                        index >= 2 &&
                                                            'sm:border-t sm:border-white/10',
                                                    )}
                                                >
                                                    <SectorMinimalIcon
                                                        name={item.icon}
                                                        className={cn(
                                                            'mt-0.5 opacity-85',
                                                            spec.accent
                                                                .textClass,
                                                        )}
                                                    />
                                                    <div className="min-w-0 flex-1">
                                                        <dt className="font-sans text-sm font-medium text-[#F8FAFC]">
                                                            {item.label}
                                                        </dt>
                                                        <dd className="mt-1 font-sans text-sm leading-relaxed font-light text-[#94A3B8]">
                                                            {item.detail}
                                                        </dd>
                                                    </div>
                                                </div>
                                            ),
                                        )}
                                    </dl>
                                </div>

                                <div
                                    className={cn(
                                        'border-l-2 py-1 pl-4 sm:pl-5',
                                        spec.accent.leftBorderClass,
                                    )}
                                >
                                    <h3 className="font-sans text-sm font-medium text-[#F8FAFC]">
                                        Personalización y alcance
                                    </h3>
                                    <p className="mt-1.5 font-sans text-sm leading-relaxed font-light text-[#CBD5E1]">
                                        {CUSTOMIZATION_SCOPE_TEXT}
                                    </p>
                                </div>
                            </section>
                        </div>
                    </div>
                </div>

                {/* Mobile & tablet persistent bottom conversion CTA */}
                {ctaHref && (
                    <div className="shrink-0 border-t border-white/10 bg-[#060A12]/96 px-5 py-3.5 backdrop-blur-xl sm:px-7 lg:hidden">
                        <a
                            href={ctaHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Cotizar el panel de control para ${spec.whatsappLabel} por WhatsApp`}
                            className={cn(
                                'group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg px-5 py-3 font-sans text-sm font-medium tracking-[-0.01em] transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
                                spec.accent.ctaClass,
                            )}
                        >
                            <span>Cotizar este panel por WhatsApp</span>
                            <ArrowRightIcon />
                        </a>
                    </div>
                )}
            </div>
        </dialog>
    );
}
