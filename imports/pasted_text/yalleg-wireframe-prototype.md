Create a low-fidelity wireframe prototype in Figma for a food 
delivery WEBSITE called "YaLlega" in Spanish. Desktop web, 
1440x900px per frame. Grayscale only but with refined, 
professional visual quality — clean spacing, clear hierarchy, 
well-proportioned components.

VISUAL STYLE:
- Background: #F5F5F5
- Surface/cards: #FFFFFF
- Light gray fills: #E8E8E8
- Medium gray: #BBBBBB
- Dark gray text secondary: #666666
- Black text primary: #1A1A1A
- Font: Inter (or Helvetica Neue)
- Border radius: 8px on all cards and buttons
- Borders: 1px solid #CCCCCC on cards, 
  2px solid #1A1A1A on primary buttons
- Image placeholders: light gray rectangle #E8E8E8 
  with centered text "[ imagen ]" in #BBBBBB
- Generous padding: 24px inside cards, 40px section gaps
- Drop shadow on cards: 0px 2px 8px rgba(0,0,0,0.08)
- No colors — only grays, whites and black

ANNOTATION STYLE:
- Small dashed rectangle, #F0F0F0 fill
- Label: [H1] to [H10] + heuristic name in 10px italic
- [WCAG-P] [WCAG-O] [WCAG-C] [WCAG-R] labels
- Place next to the component it describes

GLOBAL NAVBAR — identical on all 5 frames:
Height 64px. White background. 
Bottom border 1px solid #E8E8E8.
Left: "YaLlega" 22px bold black, 
  black filled rectangle 28x28px as logo mark
Center: nav links 14px — 
  Inicio | Restaurantes | Seguir pedido | Ayuda
  Active link: bold + 2px underline black
Right: "Iniciar sesión" ghost button (1px black border) + 
  "Registrarse" black fill white text button
All nav links connected to corresponding frames.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FRAME 1 — DETECCIÓN DE UBICACIÓN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Active nav: Inicio

Full-width hero section, background #E8E8E8, height 420px:
  Left side max-width 560px, vertically centered:
    Eyebrow text 13px #666: "Delivery en Quito"
    H1 48px bold black: "Tu comida favorita,
    donde estés"
    Body 16px #666 margin-top 16px:
    "Detectamos tu ubicación para mostrarte 
    restaurantes abiertos cerca de ti"
    
    Margin-top 32px:
    PRIMARY BUTTON 480x56px black fill white text 
    14px bold border-radius 8px:
    "  Detectar mi ubicación automáticamente"
    Caption 12px #666 margin-top 8px:
    "Usamos la ubicación de tu navegador. 
    No almacenamos tus datos."
    [H7] "Acción primaria eficiente — 1 clic"
    [H2] "Lenguaje natural del usuario"
    [WCAG-C] "Texto de ayuda visible"
    
    Divider line + text "— o ingresa tu dirección —"
    margin-top 24px
    
    Input 480x44px white bg border 1px #CCC 
    border-radius 8px:
    Label above 13px bold: "Tu dirección"
    Placeholder: "Ej: Av. Amazonas N32-65, Quito"
    [WCAG-O] "Label visible separado del placeholder"
    [WCAG-R] "Estructura semántica correcta"
    
    Button 480x44px ghost 1px black border:
    "Confirmar dirección"

  Right side: 
    Large image placeholder 480x320px #E0E0E0 
    border-radius 12px centered text "[ ilustración delivery ]"

  Annotation [H1]: show 3 state variants below hero 
  as small frames 400px wide each labeled:
    Variant A "Cargando" — gray button + progress bar
    Variant B "Éxito" — checkmark + address confirmed text
    Variant C "Error" — warning box + recovery instructions
    [H9] on Variant C: "Error con instrucción específica"

Prototype connections:
  GPS button → Frame 2
  Confirm button (filled) → Frame 2
  Confirm button (empty) → stays Frame 1 + Variant C shown

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FRAME 2 — RESTAURANTES ABIERTOS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Active nav: Restaurantes

Location confirmation bar below navbar:
Full width 40px #F5F5F5 border-bottom 1px #E8E8E8:
  "📍 Resultados para: Av. Amazonas N32-65, Quito"
  Right: "Cambiar ubicación" 13px underline → Frame 1
  [H1] "Ubicación activa siempre visible"

TWO COLUMN LAYOUT padding 40px:

Left sidebar 260px:
  White card border-radius 12px 
  border 1px #E8E8E8 padding 24px:
  
  Title "FILTROS" 11px bold uppercase #666 
  border-bottom 1px #E8E8E8 padding-bottom 12px
  
  Section "Categoría" margin-top 16px:
    Chip pills border-radius 20px 
    padding 6px 14px font-size 13px:
    [Todos — black fill white] 
    [Hamburguesas] [Pizza] [Sushi] 
    [Pollo] [Postres] [Saludable]
    inactive chips: white bg 1px #CCC border
    [H6] "Categorías visibles sin memorizar"
  
  Section "Estado" margin-top 20px:
    Row: "Solo abiertos" text + 
    toggle rectangle 36x20px black (ON state)
    Row: "Con promociones" + 
    toggle rectangle 36x20px #CCC (OFF state)
    [H5] "Cerrados filtrados por defecto"
  
  Section "Calificación" margin-top 20px:
    Pills: [3+★] [4+★ — active] [4.5+★]
  
  Button full width 212x40px ghost 
  1px #CCC border margin-top 24px:
  "Limpiar filtros"
  [H3] "Control siempre disponible"

Right main content:
  Top row margin-bottom 20px:
    "Mostrando 6 restaurantes abiertos" 13px #666
    Dropdown right: "Ordenar: Relevancia ▼"
    [H1] "Conteo de resultados visible"
  
  Grid 3 columns gap 20px:
  
  Restaurant card white border-radius 12px 
  border 1px #E8E8E8 overflow hidden 
  shadow 0 2px 8px rgba(0,0,0,0.06):
    Image placeholder 100% x 120px #E8E8E8 
    text "[ foto restaurante ]" centered
    Content padding 16px:
      Row: name 15px bold | badge right
      Row: category 13px #666 | "★4.8" | "25 min"
    Open badge: black fill white text 
    10px bold border-radius 4px padding 2px 8px
    [H4] "Todas las tarjetas estructura idéntica"
  
  Card 1: La Brasa Dorada | Pollo | ★4.8 | 25min | ABIERTO
    → Frame 3
  Card 2: Burger Master | Hamburguesas | ★4.6 | 20min | ABIERTO
    + PROMO badge gray
    → Frame 3
  Card 3: Tokyo Sushi | Sushi | ★4.7 | 35min | ABIERTO
    → Frame 3
  Card 4: El Rincón Saludable | Saludable | ★4.9 | 28min | ABIERTO
    → Frame 3
  Card 5: Postres & Café | Postres | ★4.5 | 40min | ABIERTO
    → Frame 3
  Card 6: Pizza Roma | Pizza | ★4.3 | 30min | CERRADO
    Opacity 45%, border dashed 1px #BBB
    No connection — disabled
    [H5] "Cerrado = no clickeable"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FRAME 3 — MENÚ Y CARRITO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Active nav: Restaurantes
Breadcrumb 13px: 
"Inicio > Restaurantes > La Brasa Dorada"
  [H6] "Breadcrumb muestra ubicación exacta"

Restaurant info bar full width 80px #F5F5F5 
border-bottom 1px #E8E8E8 padding 0 40px:
  Image placeholder 56x56px border-radius 8px
  "La Brasa Dorada" 18px bold | 
  "Pollo" #666 | "★4.8" | "25 min" | "ABIERTO" badge
  [H1] "Info siempre visible en header"

THREE COLUMN LAYOUT padding 40px:

Left 180px:
  "MENÚ" 11px bold uppercase #666 margin-bottom 16px
  Category links vertical:
    Active: "⭐ Populares" bold 
    left border 3px solid black bg #F5F5F5
    Inactive: "Entradas" "Platos fuertes" 
    "Bebidas" "Postres" color #666
  padding 10px 12px each border-radius 6px
  [H6] "Secciones siempre visibles"

Center flexible:
  Section title "⭐ Populares" 17px bold 
  border-bottom 2px solid #1A1A1A 
  padding-bottom 8px margin-bottom 16px

  Menu item card white border-radius 10px 
  border 1px #E8E8E8 padding 16px 
  margin-bottom 12px display flex gap 16px:
    Image 72x72px #E8E8E8 border-radius 8px 
    text "[ foto ]"
    Content flex 1:
      Name 14px bold
      Description 12px #666 2 lines
      Price 15px bold
    Right: qty control row:
      [−] 28x28px border 1px #CCC radius 6px
      [0] 28px centered 14px bold
      [+] 28x28px border 2px black radius 6px
    [H3] "Control cantidad directo"
    [WCAG-O] "Botones navegables por teclado"

  Item 1: "Pollo a la Brasa (1/4)" 
  Con papas fritas y ensalada — $8.50
  Item 2: "Combo Familiar" 
  Pollo entero, papas, ensalada, gaseosa — $24.00
  Item 3: "Alitas BBQ (10 und)" 
  Con salsa BBQ casera — $7.00

  Section "🥤 Bebidas" same style:
  Item 4: "Jugo de mora" Natural 500ml — $2.50
  Item 5: "Gaseosa 500ml" Cola, Sprite o Fanta — $1.50

Right 300px:
  White card border-radius 12px 
  border 1px #E8E8E8 padding 24px sticky top 80px:
  
  "TU PEDIDO" 13px bold uppercase #666 
  border-bottom 1px #E8E8E8 padding-bottom 12px

  Empty state:
    Dashed border rectangle 252x80px #F5F5F5 
    border-radius 8px margin 16px 0:
    "Agrega algo rico para comenzar" 
    13px #999 centered
    [H6] "Estado vacío con mensaje claro"

  Filled state (second variant frame beside):
    Item rows 13px: 
    "1x Pollo a la Brasa" right "$8.50"
    "2x Gaseosa 500ml" right "$3.00"
    Border-top 1px #E8E8E8 margin 12px 0
    "Subtotal" #666 right "$11.50"
    "Envío" #666 right "$1.50"
    Border-top 2px solid black margin 8px 0
    "TOTAL" 16px bold right "$13.00" bold
    
    Button full width 252x56px black fill 
    white text 14px bold border-radius 8px 
    margin-top 16px:
    "Ir a pagar  →  $13.00"
    [H1] "Total visible dentro del botón"
    → Frame 4
    
    Button full width 252x40px ghost 
    1px #CCC margin-top 8px:
    "✕ Vaciar carrito"
    [H3] "Deshacer siempre disponible"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FRAME 4 — CHECKOUT (dirección + pago)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Active nav: Restaurantes

Step progress indicator centered below navbar 
height 72px border-bottom 1px #E8E8E8:
  Three steps with connecting lines 120px:
  Step 1 circle 36px black fill "1" white bold
  + label "Dirección" 12px bold black below
  Line 100px 2px black
  Step 2 circle 36px white 1px #CCC "2" #999
  + label "Pago" 12px #999
  Line 100px 2px #CCC
  Step 3 circle 36px white 1px #CCC "3" #999
  + label "Confirmación" 12px #999
  [H1] "Progreso siempre visible"

TWO COLUMN LAYOUT max-width 1100px 
margin 0 auto padding 40px gap 48px:

Left 600px:

  STEP 1 — DIRECCIÓN:
  H2 20px bold: "¿A dónde enviamos tu pedido?"
  margin-bottom 24px

  Map placeholder 560x160px #E8E8E8 
  border-radius 12px border 1px #CCC 
  margin-bottom 20px:
    "[ MAPA — Pin de entrega ]" centered #999
    [H2] "Mapa como metáfora del mundo real"

  GPS button 560x52px #F5F5F5 bg 
  border 2px solid black border-radius 8px 
  14px bold:
  "📍  Usar ubicación detectada: 
  Av. Amazonas N32-65, Quito"
  [H7] "Pre-llenado desde Frame 1"
  margin-bottom 16px

  Divider "— o modifica manualmente —"
  margin 16px 0

  Form group:
    Label 13px bold "Calle principal *"
    Input 560x44px white border 1px #CCC 
    border-radius 8px margin-top 6px
  
  Two column form 268px each gap 24px:
    Label "Número / Piso" + input
    Label "Referencia" + input

  Error variant annotation (dashed box beside):
    Input red border (dark gray 2px)
    "⚠ Ingresa la calle principal" 
    12px below input
    [H9] "Error específico por campo"
    [WCAG-C] "Error comprensible en texto"

  Divider line margin 32px 0

  STEP 2 — PAGO:
  H2 20px bold: "Método de pago"
  margin-bottom 20px

  Tab row full width border-radius 8px 
  border 1px #CCC overflow hidden:
    [💳 Tarjeta — black bg white text] 
    [💵 Efectivo — white #666] 
    [🏦 Transferencia — white #666]
    Each tab border-right 1px #CCC
    [H4] "Tabs consistentes"
    [WCAG-O] "Navegables por teclado"

  Card form padding-top 20px:
    Label "Número de tarjeta *" [WCAG-R]
    Input 560x44px placeholder "1234 5678 9012 3456"
    Two columns:
      Label "Vencimiento *" input "MM/AA"
      Label "CVV *" input "123"
    Label "Nombre en la tarjeta *"
    Input 560x44px
    Row margin-top 12px:
      Checkbox 16x16px + 
      "Guardar tarjeta para próximas compras" 13px
      [H7] "Reduce esfuerzo en compras futuras"

  Error annotation (dashed box):
    Input dark border 2px
    "⚠ Número de tarjeta inválido (16 dígitos)"
    [H9] "Validación específica por campo"
    [WCAG-C] "Error en texto, no solo en color"

  Button 560x56px black fill white 14px bold 
  border-radius 8px margin-top 24px:
  "Confirmar pedido  →"
  Valid → Frame 5
  Invalid → stays + error shown
  
  Button 560x44px ghost 1px #CCC margin-top 8px:
  "← Volver al menú"
  → Frame 3
  [H3] "Siempre se puede regresar"

Right 360px sticky top 80px:
  White card border-radius 12px 
  border 1px #E8E8E8 padding 24px:
  
  "RESUMEN DEL PEDIDO" 12px bold uppercase #666
  border-bottom 1px #E8E8E8 padding-bottom 12px
  
  Item rows 14px margin-top 12px:
  "1x Pollo a la Brasa" right "$8.50"
  "2x Gaseosa 500ml" right "$3.00"
  
  Border-top 1px #E8E8E8 margin 12px 0
  "Subtotal" #666 right "$11.50"
  "Envío" #666 right "$1.50"
  Border-top 2px black margin 8px 0
  "TOTAL" 16px bold right "$13.00"
  
  Border-top 1px #E8E8E8 margin-top 16px 
  padding-top 12px:
  "📍 Entrega en:" 12px #666
  "Av. Amazonas N32-65, Quito" 13px bold
  [H1] "Dirección confirmada visible en resumen"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FRAME 5 — CONFIRMACIÓN DEL PEDIDO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Active nav: Restaurantes

Step indicator: 
[✓ 1] line black [✓ 2] line black [● 3]
All circles black, labels bold black
[H1] "Todos los pasos completados visibles"

Center content max-width 560px 
margin 0 auto padding 60px 0 text-align center:

  Circle 80x80px border 3px solid black 
  border-radius 50% margin 0 auto:
    "✓" 36px bold centered

  H2 28px bold margin-top 24px: 
  "¡Pedido realizado!"
  Text 14px #666 margin-top 8px: 
  "Pedido #YL-20481"
  [H1] "Número inmediato — evita pedido doble"

  Card white border-radius 12px 
  border 1px #E8E8E8 padding 20px 
  margin 24px 0 text-align left:
    "⏱ Tiempo estimado: 35 minutos" 15px bold
    "Llegada aproximada: 15:05" 13px #666
  
  Progress tracker 4 steps horizontal 
  margin 24px 0:
    Step 1: circle 20px black + 
    label "Recibido\n14:32" 11px below (done)
    Line 80px black
    Step 2: circle 20px #666 + 
    label "Preparando\n14:35" 11px bold (active)
    Line 80px #CCC
    Step 3: circle 20px white border #CCC + 
    label "En camino\nEst. 15:00" 11px #999
    Line 80px #CCC
    Step 4: circle 20px white border #CCC + 
    label "Entregado\nEst. 15:05" 11px #999
    [H1] "Estado del pedido siempre visible"
    [H2] "Términos del mundo real"

  Toggle row card white border 1px #E8E8E8 
  border-radius 8px padding 14px 16px 
  display flex justify-between margin 16px 0:
    "🔔 Avisarme si cambia el tiempo de entrega"
    Toggle rectangle 36x20px black (ON)
    [H1] "Alerta proactiva de cambios"

  Two buttons centered gap 16px margin-top 24px:
    "← Volver al inicio" 200x48px ghost 
    1px black border-radius 8px
    → Frame 1
    [H3] "Siempre puede volver al inicio"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PROTOTYPE FLOW SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Frame 1 → Frame 2: GPS button + Confirm address
Frame 2 → Frame 3: any open restaurant card
Frame 2 → Frame 1: "Cambiar ubicación"
Frame 3 → Frame 4: "Ir a pagar" button
Frame 3 → Frame 2: breadcrumb "Restaurantes"
Frame 4 → Frame 5: "Confirmar pedido" valid
Frame 4 → Frame 3: "← Volver al menú"
Frame 5 → Frame 1: "← Volver al inicio"
All frames → Frame 2: "Restaurantes" nav link
All frames → Frame 1: logo click