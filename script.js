// Base de datos de Recetas (Filtradas: Sin pan, arroz, tortillas. Con Frutas)
const recipesData = {
    // DESAYUNOS
    "d-lunes": {
        title: "Revuelto Clásico",
        ingredients: [
            "2 huevos enteros",
            "Tomate, cebolla y espinaca al gusto",
            "1 taza de papaya o melón",
            "1/2 taza de yogurt griego"
        ],
        prep: "Bate los huevos y cocínalos en sartén con spray de aceite junto con los vegetales. Sirve la fruta en un bowl con el yogurt.",
        tip: "Usa sal y pimienta, evita cubitos."
    },
    "d-martes": {
        title: "Omelette & Aguacate",
        ingredients: [
            "1 huevo entero",
            "1 lasca de jamón de pavo",
            "1 lasca de queso mozzarella",
            "1/2 aguacate mediano",
            "1 manzana pequeña"
        ],
        prep: "Haz el omelette relleno de jamón y queso. Acompaña con el aguacate en rodajas (tu grasa saludable) y la fruta.",
        tip: "El aguacate sustituye al pan aquí."
    },
    "d-miercoles": {
        title: "Licuado Power",
        ingredients: [
            "1 taza de leche (almendra o descremada)",
            "5 fresas o 1 banano",
            "Vainilla y hielo",
            "2 huevos (para la torta)"
        ],
        prep: "Licúa la leche con la fruta. Aparte, haz una torta de huevo con vegetales para asegurar tu proteína.",
        tip: "Si usas leche de almendra, que sea sin azúcar."
    },
    "d-jueves": {
        title: "Bowl Fresco",
        ingredients: [
            "1 taza de fruta picada",
            "1 yogurt griego (o 20g proteína)",
            "6 almendras",
            "1 huevo duro (opcional extra)"
        ],
        prep: "Mezcla la fruta con el yogurt y decora con las almendras para el crujido. El huevo es opcional si tienes mucha hambre.",
        tip: "Las almendras aportan saciedad."
    },
    "d-viernes": {
        title: "Típico Light",
        ingredients: [
            "2 huevos picados",
            "1 lasca de queso panela o fresco (asado)",
            "Tomates cherry salteados",
            "1 taza de sandía"
        ],
        prep: "Asa el queso en la plancha hasta que dore. Sirve con los huevos y tomates. Fruta aparte.",
        tip: "Cocina los tomates hasta que estén dulces."
    },
    "d-sabado": {
        title: "Banana Fit (Sin Harina)",
        ingredients: [
            "1 banano maduro",
            "1 huevo",
            "Canela y Vainilla"
        ],
        prep: "Machaca el banano y mézclalo con el huevo. Haz pequeños pancakes en la sartén con spray. NO usar avena ni harina.",
        tip: "Fuego bajo para que no se quemen."
    },

    // ALMUERZOS
    "a-lunes": {
        title: "Fajitas de Pollo",
        ingredients: [
            "4 oz de pechuga de pollo en tiras",
            "Chile verde, cebolla, zanahoria en juliana",
            "1 taza de ensalada fresca",
            "Aderezo de yogurt o limón"
        ],
        prep: "Saltea el pollo con los vegetales. Sirve con ensalada fresca.",
        tip: "Sin tortillas ni salmas."
    },
    "a-martes": {
        title: "Carne Deshilada",
        ingredients: [
            "4 oz de carne de res (Salón/Mano de piedra)",
            "Rábano, hierbabuena y cebolla picada",
            "1 taza de vegetales al vapor"
        ],
        prep: "Mezcla la carne con los vegetales picados (tipo salpicón). Acompaña con verduras calientes.",
        tip: "Usa limón abundante para dar sabor. Sin arroz."
    },
    "a-miercoles": {
        title: "Pollo a la Plancha",
        ingredients: [
            "4 oz de pollo a la plancha",
            "1/2 taza de puré de papa (sin mantequilla)",
            "1 taza de vegetales verdes"
        ],
        prep: "Sazona el pollo con mostaza y ajo. El puré prepáralo solo con sal y un chorrito de leche descremada.",
        tip: "La papa es tu único carbohidrato aquí."
    },
    "a-jueves": {
        title: "Pescado al Horno",
        ingredients: [
            "4 oz de lonja de pescado",
            "Especias (ajo, pimienta, paprika)",
            "Ensalada grande (lechuga, pepino, tomate)"
        ],
        prep: "Hornea o haz a la plancha el pescado envuelto en papel aluminio para que quede jugoso.",
        tip: "El pescado se cocina muy rápido."
    },
    "a-viernes": {
        title: "Ensalada César Fit",
        ingredients: [
            "4 oz de pollo en cuadros",
            "Cama grande de lechuga romana",
            "Aderezo de yogurt natural con ajo",
            "1 cda queso parmesano (opcional)"
        ],
        prep: "Mezcla todo en un bowl grande. Usa el aderezo natural en lugar del comercial.",
        tip: "Evita los croutones (pan)."
    },
    "a-sabado": {
        title: "Carne Asada",
        ingredients: [
            "4 oz de carne asada",
            "Chimol (tomate, cebolla, cilantro)",
            "1 oz de queso fresco o cuajada",
            "Cebollines asados"
        ],
        prep: "Disfruta el asado. Puedes agregar una salsa de tomate natural asada.",
        tip: "Evita el chorizo o tortillas."
    },

    // CENAS
    "c-lunes": {
        title: "Atún Fresco",
        ingredients: [
            "1 lata de atún en agua",
            "Pico de gallo (tomate, cebolla, cilantro)",
            "2 cdas mayonesa light",
            "Rodajas de pepino"
        ],
        prep: "Escurre bien el atún y mezcla. Usa las rodajas de pepino como 'galletas' para comer el atún.",
        tip: "Fresco, rápido y alto en proteína."
    },
    "c-martes": {
        title: "Tacos de Lechuga",
        ingredients: [
            "4 oz pollo deshilado",
            "Hojas de lechuga grandes y firmes",
            "Chimol o salsa verde"
        ],
        prep: "Usa la lechuga como la 'tortilla'. Rellena con el pollo y baña con salsa.",
        tip: "La lechuga romana funciona mejor."
    },
    "c-miercoles": {
        title: "Pizza Keto (Sin Masa)",
        ingredients: [
            "2 lascas de jamón de pavo (base)",
            "2 lascas de queso mozzarella",
            "2 cdas salsa de tomate natural",
            "Orégano"
        ],
        prep: "En una sartén, pon el jamón, encima salsa y queso. Tapa hasta que gratine.",
        tip: "Satisface el antojo de pizza sin harinas."
    },
    "c-jueves": {
        title: "Huevos Divorciados",
        ingredients: [
            "2 huevos duros o tibios",
            "Salsa de tomate natural",
            "1 taza de ejotes o vegetales verdes"
        ],
        prep: "Baña los huevos en la salsa caliente. Acompaña con ejotes sancochados.",
        tip: "Cena muy ligera para dormir bien."
    },
    "c-viernes": {
        title: "Cena Típica Light",
        ingredients: [
            "1 huevo revuelto con tomate",
            "1 oz de cuajada",
            "1/2 aguacate pequeño"
        ],
        prep: "Sirve todo junto. El aguacate aporta la cremosidad.",
        tip: "Sin plátano ni frijoles."
    },
    "c-sabado": {
        title: "Pollo al Limón",
        ingredients: [
            "4 oz trozos de pollo",
            "Jugo de 1 limón y pimienta",
            "Calabacitas o pipianes salteados"
        ],
        prep: "Saltea el pollo hasta dorar, agrega el limón al final. Sirve con vegetales verdes.",
        tip: "El limón ayuda a la digestión."
    }
};

// Funciones de navegación
function switchTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
    
    document.getElementById(tabId).classList.add('active');
    
    // Activar botón navegación correcto
    const btns = document.querySelectorAll('.nav-item');
    if(tabId === 'desayuno') btns[0].classList.add('active');
    if(tabId === 'almuerzo') btns[1].classList.add('active');
    if(tabId === 'cena') btns[2].classList.add('active');
    if(tabId === 'super') btns[3].classList.add('active');
}

// Abrir Modal
function openRecipe(id) {
    const data = recipesData[id];
    if(!data) return;

    document.getElementById('modal-title').innerText = data.title;
    document.getElementById('modal-prep').innerText = data.prep;
    document.getElementById('modal-tip').innerText = data.tip;

    const ul = document.getElementById('modal-ingredients');
    ul.innerHTML = '';
    data.ingredients.forEach(ing => {
        const li = document.createElement('li');
        li.innerText = ing;
        ul.appendChild(li);
    });

    const modal = document.getElementById('recipe-modal');
    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('open'), 10);
}

// Cerrar Modal
function closeRecipe() {
    const modal = document.getElementById('recipe-modal');
    modal.classList.remove('open');
    setTimeout(() => modal.style.display = 'none', 300);
}

// Cerrar al tocar fondo oscuro
document.getElementById('recipe-modal').addEventListener('click', function(e) {
    if (e.target === this) closeRecipe();
});

// ... (resto de tu código arriba)

// Función para el Acordeón del Supermercado
function toggleList(header) {
    // 1. Identificar la lista que sigue al header presionado
    const list = header.nextElementSibling;
    
    // 2. Alternar la clase 'open' en la lista (Muestra/Oculta)
    list.classList.toggle('open');
    
    // 3. Alternar la clase 'active' en el header (Para girar la flecha)
    header.classList.toggle('active');
}