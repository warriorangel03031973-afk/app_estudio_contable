// src/data/materias/basico/contable/unidad4.js
// Nivel Básico - Unidad 4: El Ciclo Contable, Libros Oficiales, Periodificación y Cierre en Nicaragua

export const unidad4 = {
  id: "bas-cont-u4",
  numero: 4,
  titulo: "El Ciclo Contable, Libros Oficiales y Periodificación",
  subtitulo: "Etapas del ciclo contable, formalidades del Código de Comercio y Ley 562, devengo vs. efectivo, ajustes y cierre anual contra Pérdidas y Ganancias",
  tiempoLectura: "34 min",
  teoria: [
    {
      tipo: "parrafo",
      texto: "1. El Ciclo Contable y sus Etapas Metodológicas:\nEl Ciclo Contable es el conjunto ordenado y continuo de procedimientos que ejecuta una entidad durante cada ejercicio económico (en Nicaragua, del 1 de enero al 31 de diciembre) para capturar, procesar, ajustar y resumir las transacciones mercantiles en los estados financieros. Todo registro parte de las fuentes de información contable o documentos soporte (facturas membretadas DGI, recibos oficiales de caja, comprobantes de retención, pólizas de importación DGA, contratos y planillas del INSS).\n\nSiguiendo la técnica registral clásica (Omeñaca, Capítulos 4 y 7) adaptada a la práctica nicaragüense, el ciclo comprende ocho etapas concatenadas:\n1) Asiento de Apertura: Registro inicial al 1 de enero con los saldos finales de las cuentas reales (Activo, Pasivo y Patrimonio) del ejercicio anterior, o con los aportes de constitución si la empresa inicia operaciones.\n2) Registro en el Libro Diario: Anotación cronológica, día por día, de todas las operaciones mercantiles mediante asientos que respetan la partida doble.\n3) Pase al Libro Mayor (Esquemas de T): Traslado sistemático de los cargos y abonos del Libro Diario a cada cuenta individual para conocer sus movimientos y saldo.\n4) Balanza de Comprobación de Sumas y Saldos (No Ajustada): Verificación periódica de la igualdad aritmética entre débitos y créditos antes de los ajustes.\n5) Asientos de Ajuste y Periodificación: Aplicación del principio de devengo (gastos e ingresos anticipados, acumulados por pagar o cobrar, depreciaciones y diferencial cambiario).\n6) Balanza de Comprobación Ajustada: Base definitiva con saldos depurados al 31 de diciembre.\n7) Formulación de los Estados Financieros Básicos (Resultado Integral, Situación Financiera, Flujos de Efectivo y Cambios en el Patrimonio).\n8) Asiento de Cierre Anual: Liquidación a saldo cero de todas las cuentas nominales (Ingresos, Costos y Gastos) contra la cuenta puente 'Pérdidas y Ganancias' y traslado del resultado neto al Patrimonio."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Formalidades de los Libros Contables en Nicaragua (Código de Comercio y Ley 562)",
      texto: "• Libros Obligatorios (Código de Comercio de Nicaragua, Arts. 28 al 48): Todo comerciante debe llevar en idioma español y en moneda nacional (Córdobas C$) los siguientes libros oficiales: 1) Libro de Inventarios y Balances, 2) Libro Diario, 3) Libro Mayor, y 4) Libro de Actas (y Registro de Acciones en sociedades). Los libros deben estar encuadernados, debidamente FOLIADOS (numerados correlativamente) y SELLADOS/RUBRICADOS en el Registro Público Mercantil antes de iniciar su uso (o autorizados para contabilidad computarizada).\n• Prohibiciones Estrictas (Arts. 39 al 41 CC): Está terminantemente prohibido alterar el orden progresivo de fechas, dejar espacios en blanco o huecos entre asientos, realizar TACHADURAS, RASPADURAS o ENMENDADURAS, arrancar folios o mutilar los libros. Cualquier equivocación debe corregirse mediante un nuevo asiento de rectificación o contraasiento en la fecha en que se advierta el error.\n• Conservación por 10 Años (Código de Comercio y Código Tributario — Ley No. 562): Los libros contables, comprobantes de diario, facturas originales, declaraciones fiscales y respaldos electrónicos deben conservarse en archivo durante un plazo mínimo de 10 años para responder ante auditorías mercantiles o fiscalizaciones de la DGI.",
      citas: ["NIIF-SEC2", "LCT-ART107"]
    },
    {
      tipo: "diagrama",
      componenteTipo: "flujo-contable"
    },
    {
      tipo: "parrafo",
      texto: "2. Libro Diario, Pase al Libro Mayor (Esquemas de T) y Terminología Técnica:\nEn el Libro Diario los hechos económicos se ordenan cronológicamente; cada asiento debe contener la fecha, el número de comprobante, las cuentas cargadas en el Debe, las cuentas abonadas en el Haber, la suma idéntica de ambas columnas y una explicación breve o glosa.\n\nPosteriormente, los importes se trasladan al Libro Mayor (representado didácticamente mediante esquemas de 'T'), donde la información se agrupa por cuenta. En la terminología contable profesional (Omeñaca, Cap. 4.8) destacan los siguientes conceptos:\n• Abrir una cuenta: Asignarle un código, título y registrar su primer movimiento.\n• Cargar, adeudar o debitar: Anotar una cantidad en el lado izquierdo (Debe).\n• Abonar o acreditar: Anotar una cantidad en el lado derecho (Haber).\n• Movimiento Deudor / Acreedor: Suma total de los cargos o de los abonos acumulados en la cuenta.\n• Saldo: Diferencia entre el movimiento deudor y el acreedor (Saldo Deudor si Debe > Haber; Saldo Acreedor si Haber > Debe; Saldada si Debe = Haber).\n• Liquidar o saldar una cuenta: Realizar el asiento necesario para que su saldo quede en cero (como ocurre en el cierre anual de cuentas nominales)."
    },
    {
      tipo: "modelo",
      componenteModelo: "libros-diario-mayor"
    },
    {
      tipo: "parrafo",
      texto: "3. Balanza de Comprobación de Sumas y Saldos y Corrección de Errores Contables:\nLa Balanza de Comprobación (Balance de Sumas y Saldos, Omeñaca Cap. 5) es un estado demostrativo periódico —elaborado mensualmente y al cierre del ejercicio— que lista todas las cuentas del Libro Mayor con cuatro columnas numéricas: Sumas del Debe, Sumas del Haber, Saldos Deudores y Saldos Acreedores. Su función es comprobar que:\n1) La suma de movimientos del Debe coincide con la suma de movimientos del Haber (y ambas igualan el total acumulado del Libro Diario).\n2) La suma de saldos deudores es idéntica a la suma de saldos acreedores.\n\nLimitaciones y métodos de corrección de errores:\nLa balanza detecta errores aritméticos, pases incompletos o traslados invertidos, pero NO detecta la omisión total de una operación ni errores de imputación entre cuentas del mismo lado (por ejemplo, cargar Mobiliario en lugar de Gasto de Papelería). Cuando se descubre un error en libros ya asentados, la ley prohíbe borrar o tachar; en su lugar se aplican dos métodos técnicos:\n• Método de Contraasiento (Anulación): Se registra un asiento exactamente inverso al erróneo para anular su efecto y, acto seguido, se contabiliza el asiento correcto.\n• Método de Complemento o Rectificación: Si solo faltó o sobró una diferencia numérica entre las mismas cuentas, se registra un asiento adicional por la diferencia."
    },
    {
      tipo: "modelo",
      componenteModelo: "balanza-comprobacion"
    },
    {
      tipo: "parrafo",
      texto: "4. Periodificación Contable y Principio de Devengo (Base de Acumulación vs. Base de Efectivo):\nConforme a la Sección 2 de las NIIF para PYMES (párrafo 2.36) y a la Ley 822 en Nicaragua, la contabilidad financiera debe llevarse obligatoriamente bajo la Base de Acumulación o Devengo (excepto el Estado de Flujos de Efectivo). Es esencial distinguir ambos enfoques:\n• Base de Efectivo: Reconoce ingresos únicamente cuando entra dinero a caja o bancos, y gastos únicamente cuando se desembolsa efectivo. No mide adecuadamente la rentabilidad ni las obligaciones pendientes, por lo que está prohibida para estados financieros formales.\n• Base de Acumulación o Devengo (Periodificación Contable, Omeñaca Cap. 15): Reconoce los ingresos cuando se ganan (se transfiere el bien o se presta el servicio) y los gastos cuando se incurren o consumen, independientemente de cuándo se cobre o pague el dinero.\n\nTipos principales de asientos de ajuste al cierre del período:\n1) Gastos Pagados por Anticipado (Activos Diferidos): Desembolsos previos por seguros (pólizas INISER) o alquileres que cubren varios meses; al cierre se amortiza la porción consumida (cargo a Gasto, abono al Activo Diferido).\n2) Ingresos Cobrados por Anticipado (Anticipos de Clientes / Pasivos Diferidos): Dinero recibido de clientes antes de entregar el bien o prestar el servicio; al prestarse el servicio se devenga el ingreso (cargo a Anticipos de Clientes, abono a Ingresos).\n3) Gastos Acumulados por Pagar: Gastos ya incurridos al cierre que aún no se han pagado ni facturado, como servicios básicos (ENEL, ENACAL), intereses bancarios devengados y prestaciones laborales mensuales en Nicaragua (8.33% Aguinaldo, 8.33% Vacaciones y 8.33% Indemnización Art. 45 CT).\n4) Ingresos Acumulados por Cobrar: Ingresos ya ganados al cierre pendientes de cobro (intereses ganados sobre certificados de depósito o servicios prestados pendientes de liquidación).\n5) Depreciación de Propiedad, Planta y Equipo: Distribución sistemática del costo de los activos fijos. En Nicaragua, el Art. 44 del Reglamento de la Ley 822 establece las cuotas máximas anuales en línea recta: Edificios 5% (20 años), Maquinaria Industrial 10% (10 años), Vehículos y Mobiliario de Oficina 20% (5 años) y Equipos de Computación 50% (2 años)."
    },
    {
      tipo: "parrafo",
      texto: "5. Procedimiento de Cierre Anual de Cuentas Nominales contra Pérdidas y Ganancias:\nAl finalizar el ejercicio fiscal el 31 de diciembre, después de elaborar la Balanza de Comprobación Ajustada y los Estados Financieros, todas las cuentas nominales o de resultados (Ingresos, Costos y Gastos) deben quedar con saldo CERO para iniciar limpias el 1 de enero del siguiente año. El procedimiento técnico consta de tres pasos:\n• Paso 1 (Cierre de Ingresos): Las cuentas de Ingresos (saldo acreedor) se cargan en el Debe contra la cuenta puente 'Pérdidas y Ganancias' en el Haber.\n• Paso 2 (Cierre de Costos y Gastos): Las cuentas de Costos y Gastos (saldo deudor) se acreditan en el Haber contra 'Pérdidas y Ganancias' en el Debe.\n• Paso 3 (Determinación del Impuesto y Traslado al Patrimonio): Si el saldo de 'Pérdidas y Ganancias' es acreedor (Utilidad Antes de Impuestos), se calcula y provisiona el IR anual (30% Art. 52 Ley 822) y el remanente neto se traslada en el Haber a la cuenta patrimonial 'Utilidad Neta del Ejercicio', dejando saldada en cero la cuenta 'Pérdidas y Ganancias'."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Lista de Verificación Antes de Emitir Estados Financieros y Cerrar el Año",
      texto: "1. Verifica que ningún libro contable tenga tachaduras; todo error se corrige con contraasiento.\n2. Confirma que la Balanza de Sumas y Saldos cuadre al centavo antes y después de los ajustes por devengo.\n3. Revisa que los seguros/alquileres prepagados y los anticipos de clientes estén periodificados exactamente al cierre.\n4. Comprueba que tras el cierre contra 'Pérdidas y Ganancias', todas las cuentas de las clases 4 (Ingresos), 5 (Costos) y 6 (Gastos) queden en C$ 0.00.",
      citas: ["NIIF-SEC4", "NIIF-SEC5"]
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Ajuste por Periodificación de Seguro Pagado por Adelantado (INISER)",
      enunciado: "El 1 de enero, 'NicaDistribuciones S.A.' paga a INISER una póliza de seguro contra incendios para su bodega con vigencia anual (12 meses) por C$ 36,000.00 más 15% de IVA (C$ 5,400.00), mediante transferencia bancaria desde BAC (total C$ 41,400.00). Al 31 de enero, al preparar los ajustes mensuales por principio de devengo, se registra la amortización correspondiente al primer mes transcurrido.",
      explicacion: "Análisis en dos momentos (Base de Devengo):\n1. Momento del pago (1 de enero): Se carga el activo diferido '11611 Seguros Pagados por Anticipado' (C$ 36,000.00) y el IVA Crédito Fiscal (C$ 5,400.00), acreditando Bancos Nacionales (C$ 41,400.00) en el Haber.\n2. Asiento de ajuste mensual (31 de enero): Cuota mensual devengada = C$ 36,000.00 ÷ 12 meses = C$ 3,000.00. Se carga Gastos de Administración y se acredita Seguros Pagados por Anticipado, quedando un saldo por devengar de C$ 33,000.00 (11 meses).",
      asiento: [
        { cuenta: "11611 - Seguros Pagados por Anticipado (Póliza 12 meses)", debe: 36000.00, haber: 0 },
        { cuenta: "11711 - IVA Crédito Fiscal 15%", debe: 5400.00, haber: 0 },
        { cuenta: "11131 - Bancos Nacionales (Transferencia BAC a INISER)", debe: 0, haber: 41400.00 },
        { cuenta: "61111 - Gastos de Administración (Seguro devengado enero)", debe: 3000.00, haber: 0 },
        { cuenta: "11611 - Seguros Pagados por Anticipado (Amortización 1/12)", debe: 0, haber: 3000.00 }
      ],
      cuentasT: [
        {
          cuenta: "11611 Seguros Pagados por Anticipado",
          debe: ["36,000.00"],
          haber: ["3,000.00"],
          saldo: "Deudor: C$ 33,000.00"
        },
        {
          cuenta: "61111 Gastos de Administración",
          debe: ["3,000.00"],
          haber: [],
          saldo: "Deudor: C$ 3,000.00"
        },
        {
          cuenta: "11131 Bancos Nacionales",
          debe: [],
          haber: ["41,400.00"],
          saldo: "Acreedor (salida): C$ 41,400.00"
        }
      ]
    },
    {
      titulo: "Caso 2: Devengo de Anticipo de Clientes (Ingresos Cobrados por Anticipado)",
      enunciado: "El 5 de febrero, un cliente deposita en la cuenta bancaria de BAC C$ 46,000.00 como pago anticipado por un servicio de consultoría contable que se ejecutará en marzo (valor del servicio C$ 40,000.00 más 15% de IVA C$ 6,000.00). El 28 de marzo, al concluir y entregar satisfactoriamente el informe de consultoría, se realiza el asiento de ajuste para devengar el ingreso.",
      explicacion: "Aplicación del principio de devengo en pasivos diferidos:\n1. En febrero (cobro anticipado): Aunque entró el dinero a Bancos (C$ 46,000.00 al Debe), aún NO se ha ganado el ingreso porque el servicio no se ha prestado. Se reconoce un Pasivo Corriente en '21311 Anticipos de Clientes' (C$ 40,000.00 al Haber) y el IVA Débito Fiscal (C$ 6,000.00 al Haber).\n2. En marzo (al prestar el servicio): Se cancela el pasivo cargando '21311 Anticipos de Clientes' (C$ 40,000.00 al Debe) y se reconoce el ingreso devengado en '41121 Ingresos por Servicios' (C$ 40,000.00 al Haber).",
      asiento: [
        { cuenta: "11131 - Bancos Nacionales (Depósito anticipo cliente BAC)", debe: 46000.00, haber: 0 },
        { cuenta: "21311 - Anticipos de Clientes (Pasivo diferido)", debe: 0, haber: 40000.00 },
        { cuenta: "21541 - IVA Débito Fiscal por Pagar 15%", debe: 0, haber: 6000.00 },
        { cuenta: "21311 - Anticipos de Clientes (Devengo por servicio prestado)", debe: 40000.00, haber: 0 },
        { cuenta: "41121 - Ingresos por Servicios (Ingreso devengado)", debe: 0, haber: 40000.00 }
      ],
      cuentasT: [
        {
          cuenta: "21311 Anticipos de Clientes (Pasivo)",
          debe: ["40,000.00"],
          haber: ["40,000.00"],
          saldo: "Saldada: C$ 0.00"
        },
        {
          cuenta: "41121 Ingresos por Servicios",
          debe: [],
          haber: ["40,000.00"],
          saldo: "Acreedor: C$ 40,000.00"
        },
        {
          cuenta: "11131 Bancos Nacionales",
          debe: ["46,000.00"],
          haber: [],
          saldo: "Deudor: C$ 46,000.00"
        }
      ]
    },
    {
      titulo: "Caso 3: Cálculo y Registro de Depreciación Anual según Art. 44 Reglamento de la Ley 822",
      enunciado: "Al 31 de diciembre, 'NicaDistribuciones S.A.' debe registrar la depreciación anual en línea recta de sus activos fijos conforme a las tasas máximas fiscales del Art. 44 del Reglamento de la Ley 822 en Nicaragua: (1) Edificio administrativo con costo de C$ 1,200,000.00 (5% anual); (2) Camioneta de reparto con costo de C$ 400,000.00 (20% anual); (3) Equipos de computación administrativos con costo de C$ 60,000.00 (50% anual). Calcula y registra el ajuste anual.",
      explicacion: "Cálculo de cuotas anuales bajo Art. 44 Reglamento Ley 822:\n• Edificio administrativo (20 años / 5% anual): C$ 1,200,000.00 × 5% = C$ 60,000.00 (Gasto de Administración).\n• Equipos de computación (2 años / 50% anual): C$ 60,000.00 × 50% = C$ 30,000.00 (Gasto de Administración).\n  → Total Gasto de Administración por depreciación = C$ 90,000.00.\n• Camioneta de reparto (5 años / 20% anual): C$ 400,000.00 × 20% = C$ 80,000.00 (Gasto de Venta).\nCada depreciación se acredita en su respectiva cuenta complementaria de activo [CR] (Depreciación Acumulada).",
      asiento: [
        { cuenta: "61111 - Gastos de Administración (Depreciación Edificio y Cómputo)", debe: 90000.00, haber: 0 },
        { cuenta: "61211 - Gastos de Venta (Depreciación Vehículo de Reparto)", debe: 80000.00, haber: 0 },
        { cuenta: "12191 - Depreciación Acumulada de Edificios [CR]", debe: 0, haber: 60000.00 },
        { cuenta: "12192 - Depreciación Acumulada de Vehículos [CR]", debe: 0, haber: 80000.00 },
        { cuenta: "12193 - Depreciación Acumulada de Equipos de Cómputo [CR]", debe: 0, haber: 30000.00 }
      ],
      cuentasT: [
        {
          cuenta: "61111 Gastos de Administración",
          debe: ["90,000.00"],
          haber: [],
          saldo: "Deudor: C$ 90,000.00"
        },
        {
          cuenta: "61211 Gastos de Venta",
          debe: ["80,000.00"],
          haber: [],
          saldo: "Deudor: C$ 80,000.00"
        },
        {
          cuenta: "12191 / 92 / 93 Depreciaciones Acumuladas [CR]",
          debe: [],
          haber: ["60,000.00", "80,000.00", "30,000.00"],
          saldo: "Acreedor [CR]: C$ 170,000.00"
        }
      ]
    },
    {
      titulo: "Caso 4: Corrección de Error Contable sin Tachaduras (Método de Contraasiento — Art. 39 CC)",
      enunciado: "Al revisar los pases del Libro Diario antes de emitir la Balanza de Comprobación, el contador detecta que una compra de papelería y útiles de oficina por C$ 4,000.00 pagada con cheque de BAC se contabilizó erróneamente cargando la cuenta '12131 Mobiliario y Equipo' en lugar de '61111 Gastos de Administración'. Dado que el Código de Comercio prohíbe tachaduras o borrones, realiza la corrección mediante contraasiento y registro correcto.",
      explicacion: "Procedimiento técnico de corrección (Omeñaca Cap. 5.4):\n1. Asiento de Contraasiento (anulación): Se invierte el asiento equivocado cargando Bancos por C$ 4,000.00 y acreditando Mobiliario y Equipo por C$ 4,000.00, dejando Mobiliario en saldo cero respecto a esa operación.\n2. Asiento Correcto: Se carga Gastos de Administración (Papelería) por C$ 4,000.00 y se acredita Bancos Nacionales por C$ 4,000.00 (reflejando la salida bancaria en el Haber).",
      asiento: [
        { cuenta: "11131 - Bancos Nacionales (Contraasiento anulación error)", debe: 4000.00, haber: 0 },
        { cuenta: "12131 - Mobiliario y Equipo (Reversión cargo erróneo)", debe: 0, haber: 4000.00 },
        { cuenta: "61111 - Gastos de Administración (Papelería - Registro correcto)", debe: 4000.00, haber: 0 },
        { cuenta: "11131 - Bancos Nacionales (Pago cheque BAC correcto)", debe: 0, haber: 4000.00 }
      ],
      cuentasT: [
        {
          cuenta: "12131 Mobiliario y Equipo",
          debe: ["4,000.00 (Err)"],
          haber: ["4,000.00 (Rev)"],
          saldo: "Saldada: C$ 0.00"
        },
        {
          cuenta: "61111 Gastos de Administración",
          debe: ["4,000.00"],
          haber: [],
          saldo: "Deudor: C$ 4,000.00"
        },
        {
          cuenta: "11131 Bancos Nacionales",
          debe: ["4,000.00 (Rev)"],
          haber: ["4,000.00 (Err)", "4,000.00 (Corr)"],
          saldo: "Acreedor neto (salida): C$ 4,000.00"
        }
      ]
    },
    {
      titulo: "Caso 5: Asientos de Cierre Anual contra Pérdidas y Ganancias y Traslado al Patrimonio",
      enunciado: "La Balanza de Comprobación Ajustada al 31 de diciembre muestra: Ventas Netas C$ 1,200,000.00 (acreedor); Costo de Ventas C$ 700,000.00 (deudor); Gastos de Venta C$ 140,000.00 (deudor); Gastos de Administración C$ 160,000.00 (deudor). Ejecuta el procedimiento completo de cierre anual utilizando la cuenta puente 'Pérdidas y Ganancias', provisiona el 30% de IR anual (Ley 822) y traslada la utilidad neta al Patrimonio.",
      explicacion: "Secuencia oficial de cierre en tres pólizas:\n1. Cierre de Ingresos: Se carga '41111 Ventas Netas' (C$ 1,200,000) contra '31311 Pérdidas y Ganancias'.\n2. Cierre de Costos y Gastos: Se carga '31311 Pérdidas y Ganancias' (C$ 1,000,000) y se acreditan Costo de Ventas (C$ 700,000), Gastos de Venta (C$ 140,000) y Gastos de Administración (C$ 160,000).\n3. Liquidación de Pérdidas y Ganancias: Su saldo acreedor es de C$ 200,000.00 (Utilidad Antes de Impuestos). Se debita '31311 Pérdidas y Ganancias' por C$ 200,000.00 para dejarla en cero, acreditando el IR por Pagar DGI 30% (C$ 60,000.00) y la '31221 Utilidad Neta del Ejercicio' en el Patrimonio (C$ 140,000.00).",
      asiento: [
        { cuenta: "41111 - Ventas Netas (Cierre de ingresos)", debe: 1200000.00, haber: 0 },
        { cuenta: "31311 - Pérdidas y Ganancias (Traslado de ingresos)", debe: 0, haber: 1200000.00 },
        { cuenta: "31311 - Pérdidas y Ganancias (Traslado de costos y gastos)", debe: 1000000.00, haber: 0 },
        { cuenta: "51111 - Costo de Ventas (Cierre)", debe: 0, haber: 700000.00 },
        { cuenta: "61211 - Gastos de Venta (Cierre)", debe: 0, haber: 140000.00 },
        { cuenta: "61111 - Gastos de Administración (Cierre)", debe: 0, haber: 160000.00 },
        { cuenta: "31311 - Pérdidas y Ganancias (Liquidación saldo contra IR y Patrimonio)", debe: 200000.00, haber: 0 },
        { cuenta: "21511 - Impuesto sobre la Renta por Pagar DGI (30%)", debe: 0, haber: 60000.00 },
        { cuenta: "31221 - Utilidad Neta del Ejercicio (Traslado a Patrimonio)", debe: 0, haber: 140000.00 }
      ],
      cuentasT: [
        {
          cuenta: "31311 Pérdidas y Ganancias (Puente)",
          debe: ["1,000,000.00", "200,000.00"],
          haber: ["1,200,000.00"],
          saldo: "Saldada: C$ 0.00"
        },
        {
          cuenta: "21511 IR por Pagar DGI (30%)",
          debe: [],
          haber: ["60,000.00"],
          saldo: "Acreedor: C$ 60,000.00"
        },
        {
          cuenta: "31221 Utilidad Neta del Ejercicio",
          debe: [],
          haber: ["140,000.00"],
          saldo: "Acreedor: C$ 140,000.00"
        }
      ]
    }
  ],
  evaluacion: [
    {
      id: "bas-cont-u4-q1",
      pregunta: "¿Cuáles son los cuatro libros oficiales obligatorios para las sociedades mercantiles según el Código de Comercio de Nicaragua (Art. 28)?",
      opciones: [
        "Libro de Caja Chica, Libro de Bancos, Kardex y Planilla",
        "Libro de Inventarios y Balances, Libro Diario, Libro Mayor y Libro de Actas",
        "Únicamente Libro Diario y Libro de Compras",
        "Solo un archivo Excel sin foliado ni registro"
      ],
      respuestaCorrecta: 1,
      explicacion: "El Código de Comercio nicaragüense exige llevar debidamente foliados y sellados el Libro de Inventarios y Balances, Libro Diario, Libro Mayor y Libro de Actas (o Copiador)."
    },
    {
      id: "bas-cont-u4-q2",
      pregunta: "Según el Código de Comercio y el Código Tributario de Nicaragua (Ley 562), ¿durante cuántos años como mínimo deben conservarse los libros contables y su documentación soporte?",
      opciones: [
        "2 años",
        "5 años",
        "10 años",
        "1 año"
      ],
      respuestaCorrecta: 2,
      explicacion: "La legislación mercantil y tributaria nicaragüense exige conservar los libros de contabilidad y comprobantes justificativos por un plazo mínimo de 10 años."
    },
    {
      id: "bas-cont-u4-q3",
      pregunta: "Si un auxiliar contable comete un error al asentar una cifra en el Libro Diario oficial, ¿qué debe hacer conforme a los Arts. 39 al 41 del Código de Comercio?",
      opciones: [
        "Usar corrector líquido y reescribir la cifra correcta encima",
        "Arrancar el folio completo y volver a imprimir la página",
        "Realizar un asiento de rectificación o contraasiento en la fecha en que se advierte el error, sin tachaduras ni enmendaduras",
        "Dejar el error sin corregir hasta el próximo año"
      ],
      respuestaCorrecta: 2,
      explicacion: "El Código de Comercio prohíbe tajantemente tachaduras, raspaduras, enmendaduras y mutilación de folios; los errores se salvan mediante contraasiento o asiento de rectificación."
    },
    {
      id: "bas-cont-u4-q4",
      pregunta: "¿Qué diferencia fundamental existe entre la 'base de efectivo' y la 'base de acumulación o devengo' en contabilidad?",
      opciones: [
        "No existe diferencia; ambas registran solo cuando entra dinero al banco",
        "La base de efectivo registra solo cobros y pagos de dinero, mientras que la base de devengo reconoce ingresos cuando se ganan y gastos cuando se incurren, con independencia de cuándo se cobre o pague",
        "La base de efectivo es obligatoria para el Balance General según NIIF PYMES",
        "La base de devengo solo se aplica para el pago de planillas"
      ],
      respuestaCorrecta: 1,
      explicacion: "La Sección 2 de NIIF para PYMES exige preparar los estados financieros (excepto el flujo de efectivo) sobre la base de acumulación o devengo, reconociendo los hechos económicos cuando ocurren."
    },
    {
      id: "bas-cont-u4-q5",
      pregunta: "¿Cuál es la finalidad principal de elaborar la Balanza de Comprobación de Sumas y Saldos?",
      opciones: [
        "Calcular directamente el Impuesto sobre la Renta anual",
        "Verificar la igualdad aritmética de los cargos y abonos trasladados del Diario al Mayor, tanto en sumas acumuladas como en saldos",
        "Sustituir al Estado de Flujos de Efectivo",
        "Registrar la depreciación de los vehículos"
      ],
      respuestaCorrecta: 1,
      explicacion: "La Balanza de Sumas y Saldos comprueba que Sumas Debe = Sumas Haber y que Saldos Deudores = Saldos Acreedores antes y después de los ajustes."
    },
    {
      id: "bas-cont-u4-q6",
      pregunta: "¿Qué tipo de error NO impide que la Balanza de Comprobación siga cuadrando exactamente?",
      opciones: [
        "Un asiento en el que el Debe fue C$ 15,000 y el Haber C$ 12,000",
        "Cargar una compra de papelería a la cuenta 'Mobiliario y Equipo' en lugar de 'Gastos de Administración'",
        "Omitir el pase al Mayor del abono de una factura",
        "Sumar mal la columna de saldos deudores"
      ],
      respuestaCorrecta: 1,
      explicacion: "Si se imputa el importe correcto en el lado correcto (Debe) pero en una cuenta equivocada de igual naturaleza, la igualdad numérica se mantiene y la balanza no lo detecta."
    },
    {
      id: "bas-cont-u4-q7",
      pregunta: "Cuando una empresa recibe un anticipo en efectivo de un cliente por un servicio que prestará el mes siguiente, ¿cómo debe registrarse inicialmente y cómo se ajusta al prestar el servicio?",
      opciones: [
        "Se registra como Ingreso desde el primer día",
        "Inicialmente se abona a un Pasivo ('Anticipos de Clientes'); al prestar el servicio se carga dicho Pasivo y se abona a Ingresos por Servicios",
        "Se registra como Capital Social Aportado",
        "Se carga a Gastos de Venta"
      ],
      respuestaCorrecta: 1,
      explicacion: "Por el principio de devengo, un cobro anticipado representa una obligación (pasivo diferido) hasta que la entidad cumple con prestar el servicio o entregar el bien."
    },
    {
      id: "bas-cont-u4-q8",
      pregunta: "Una empresa paga el 1 de enero C$ 24,000.00 por un seguro anual (12 meses) de su bodega. ¿Qué asiento de ajuste por periodificación debe realizar al 31 de enero?",
      opciones: [
        "Cargar Bancos C$ 24,000 y acreditar Seguros Pagados por Anticipado C$ 24,000",
        "Cargar Gastos de Administración C$ 2,000.00 y acreditar Seguros Pagados por Anticipado C$ 2,000.00",
        "Cargar Seguros Pagados por Anticipado C$ 2,000.00 y acreditar Ventas C$ 2,000.00",
        "No hacer ningún asiento hasta diciembre"
      ],
      respuestaCorrecta: 1,
      explicacion: "Por el principio de devengo, cada mes transcurrido se consume 1/12 de la póliza (C$ 2,000.00), reconociendo el gasto del período y disminuyendo el activo diferido."
    },
    {
      id: "bas-cont-u4-q9",
      pregunta: "Conforme al Art. 44 del Reglamento de la Ley 822 en Nicaragua, ¿cuáles son las tasas máximas anuales de depreciación en línea recta para Edificios, Vehículos y Equipos de Cómputo, respectivamente?",
      opciones: [
        "Edificios 20%, Vehículos 10%, Equipos de Cómputo 5%",
        "Edificios 5%, Vehículos 20%, Equipos de Cómputo 50%",
        "Edificios 10%, Vehículos 50%, Equipos de Cómputo 20%",
        "Todos se deprecian al 25% anual"
      ],
      respuestaCorrecta: 1,
      explicacion: "El Art. 44 del Reglamento de la Ley 822 establece: Edificios 5% (20 años), Maquinaria 10% (10 años), Vehículos y Mobiliario 20% (5 años) y Equipos de Cómputo 50% (2 años)."
    },
    {
      id: "bas-cont-u4-q10",
      pregunta: "¿Qué porcentaje mensual sobre la nómina devengada se provisiona en Nicaragua para cubrir el Aguinaldo (décimo tercer mes) y las Vacaciones?",
      opciones: [
        "2% por cada prestación",
        "8.33% mensual para Aguinaldo y 8.33% mensual para Vacaciones (1/12 cada uno)",
        "15% equivalente al IVA",
        "30% equivalente al IR anual"
      ],
      respuestaCorrecta: 1,
      explicacion: "Al devengarse un mes de salario por cada 12 meses de servicio (1 ÷ 12 = 8.33%), se provisiona mensualmente el 8.33% de aguinaldo y el 8.33% de vacaciones."
    },
    {
      id: "bas-cont-u4-q11",
      pregunta: "¿Qué función cumple la cuenta puente 'Pérdidas y Ganancias' en el procedimiento de cierre anual al 31 de diciembre?",
      opciones: [
        "Permanecer con saldo abierto durante todo el año siguiente en el Activo Corriente",
        "Recibir el cierre de todas las cuentas nominales (Ingresos al Haber; Costos y Gastos al Debe) para determinar el resultado del ejercicio y trasladarlo al Patrimonio, quedando ella misma en cero",
        "Registrar únicamente los préstamos bancarios a largo plazo",
        "Reemplazar al Libro Mayor"
      ],
      respuestaCorrecta: 1,
      explicacion: "La cuenta Pérdidas y Ganancias resume la liquidación de ingresos, costos y gastos al 31 de diciembre y luego se salda en cero al trasladar el IR por pagar y la utilidad o pérdida neta al Patrimonio."
    },
    {
      id: "bas-cont-u4-q12",
      pregunta: "¿Cuál es la etapa del ciclo contable que sirve de base definitiva para formular el Estado de Resultados y el Estado de Situación Financiera?",
      opciones: [
        "El Asiento de Apertura del 1 de enero",
        "La Balanza de Comprobación Ajustada",
        "La Balanza de Comprobación No Ajustada antes de depreciaciones",
        "El Archivo de facturas anuladas"
      ],
      respuestaCorrecta: 1,
      explicacion: "Una vez registrados los ajustes por devengo (depreciaciones, amortizaciones, provisiones e impuestos), la Balanza de Comprobación Ajustada contiene los saldos definitivos para elaborar los estados financieros."
    }
  ]
};
