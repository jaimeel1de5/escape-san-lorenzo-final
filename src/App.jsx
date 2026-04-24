import React, { useState, useEffect } from 'react';

// --- ICONOS DIBUJADOS MANUALMENTE (Para evitar errores de instalación) ---
const SvgIcon = ({ children, size, className, strokeWidth = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}>
    {children}
  </svg>
);
const Globe = (p) => <SvgIcon {...p}><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></SvgIcon>;
const Unlock = (p) => <SvgIcon {...p}><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></SvgIcon>;
const Lock = (p) => <SvgIcon {...p}><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></SvgIcon>;
const AlertCircle = (p) => <SvgIcon {...p}><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></SvgIcon>;
const ArrowRight = (p) => <SvgIcon {...p}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></SvgIcon>;
const ArrowDown = (p) => <SvgIcon {...p}><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></SvgIcon>;
const Delete = (p) => <SvgIcon {...p}><path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"/><line x1="18" y1="9" x2="12" y2="15"/><line x1="12" y1="9" x2="18" y2="15"/></SvgIcon>;
const Type = (p) => <SvgIcon {...p}><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></SvgIcon>;
const ImageIcon = (p) => <SvgIcon {...p}><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></SvgIcon>;

// --- DICCIONARIO DE IDIOMAS ---
const translations = {
  es: {
    selectLanguage: "Selecciona tu idioma",
    introTitle: "San Lorenzo Maggiore Escape Room",
    introP1: "Bienvenido al sistema de candados digitales.",
    introH3: "Cómo jugar:",
    introLi1: "Escucha atentamente a tu guía digital para la historia y las pistas.",
    introLi2: "Explora el espacio físico a tu alrededor.",
    introLi3: "Usa este dispositivo para introducir códigos, ordenar elementos y resolver puzles.",
    introLi4: "Cada respuesta correcta desbloqueará la siguiente prueba.",
    startBtn: "Comenzar Juego",
    continueBtn: "Continuar",
    verifyBtn: "Comprobar",
    
    encTitle: "El Encuentro",
    encDesc: "Escucha a tu guía digital e introduce el año del encuentro.",
    encInput: "Introduce el año:",
    wrongYear: "Año incorrecto. ¡Vuelve a escuchar la historia!",
    
    t1Title: "Prueba 1: Los Pilares Ocultos",
    t1Desc: "Escanea los triggers de Artivive para ver la ubicación original de los pilares. Busca los números ocultos para formar el código secreto de 4 dígitos.",
    t1Input: "Introduce el código:",
    wrongCode: "Código incorrecto. Inténtalo de nuevo.",
    
    t2Title: "Prueba 2: Los Arcos",
    t2Desc: "Reconstruye el orden real de los arcos (De izquierda a derecha). Toca un elemento abajo y luego una caja vacía para colocarlo.",
    romanesque: "Románico",
    gothic: "Gótico",
    renaissance: "Renacentista",
    t2PlacedAllImgs: "Todas las imágenes colocadas",
    t2PlacedAllNames: "Todos los nombres colocados",
    wrongOrder: "Orden o combinación incorrecta. ¡Inténtalo de nuevo!",
    t2Btn: "Confirmar Orden",
    
    t3Title: "Prueba 3: El Altar",
    t3Desc: "Desliza las piezas para reconstruir la imagen original del altar.",
    t3Success: "¡Altar restaurado! Continuando...",
    t3Keep: "Sigue deslizando...",
    
    t4Title: "Prueba 4: El Código Secreto",
    t4Desc: "Mira hacia el suelo, escanea el código que encuentres ahí e introduce la palabra secreta para revelar tu siguiente pista.",
    t4Input: "Introduce la palabra secreta:",
    wrongWord: "Palabra incorrecta. Sigue buscando.",
    
    m1Title: "El Mapa",
    m1Desc: "Usa este mapa para encontrar tu próximo destino dentro de la basílica.",
    
    t5Title: "Prueba 5: Los Frescos",
    t5Desc: "Conecta los dibujos en la pared usando estas listas de personajes, luego introduce el código oculto.",
    t5Input: "Introduce el código:",
    
    t6Title: "Prueba 6: Las Virtudes",
    t6Desc: "Cuenta el número de letras en los nombres de las siguientes virtudes e introduce la secuencia numérica.",
    t6Virtue: "Virtud",
    wrongCounts: "Conteos incorrectos. Inténtalo de nuevo.",
    
    t7Title: "Prueba 7: La Palabra Oculta",
    t7Desc: "Encuentra la palabra oculta que conduce a las ruinas subterráneas.",
    t7Input: "Introduce la palabra secreta:",
    
    m2Title: "Mapa del Macellum",
    m2Desc: "Usa este nuevo mapa para navegar por el antiguo mercado subterráneo.",
    m2Btn: "Entrar al Macellum",
    
    t8Title: "Prueba 8: El Macellum",
    t8Desc: "Escanea los iconos de los negocios y ordénalos conforme los vas dejando a tu derecha al avanzar por el pasillo.",
    t8Input: "Introduce la secuencia de 5 dígitos:",
    macDrycleaner: "Tintorería",
    macLaundry: "Lavandería",
    macBakery: "Panadería",
    macFish: "Pescadería",
    macBank: "Banco",
    wrongSequence: "Secuencia incorrecta. Inténtalo de nuevo.",
    
    succTitle: "¡Felicidades!",
    succDesc: "Has completado con éxito todas las pruebas y desbloqueado los secretos de San Lorenzo Maggiore. ¡Gracias por jugar!",
    succQuote: "\"¡Has estado magnífico! Ahora, un último favor: sigue adelante por las antiguas ruinas romanas... Fiammetta me espera allí.\"",
  },
  en: {
    selectLanguage: "Select your language",
    introTitle: "San Lorenzo Maggiore Escape Room",
    introP1: "Welcome to the digital padlock system.",
    introH3: "How to play:",
    introLi1: "Listen carefully to your digital guide for the story and clues.",
    introLi2: "Explore the physical space around you.",
    introLi3: "Use this device to enter secret codes, arrange elements, and solve puzzles.",
    introLi4: "Every correct answer will unlock the next trial.",
    startBtn: "Start Game",
    continueBtn: "Continue",
    verifyBtn: "Verify",
    
    encTitle: "The Encounter",
    encDesc: "Listen to your digital guide and enter the year of the encounter.",
    encInput: "Enter the year:",
    wrongYear: "Incorrect year. Listen to the story again!",
    
    t1Title: "Trial 1: Hidden Pillars",
    t1Desc: "Scan the Artivive triggers to see the original location of the pillars. Find the hidden numbers to form the 4-digit secret code.",
    t1Input: "Enter the code:",
    wrongCode: "Incorrect code. Try again.",
    
    t2Title: "Trial 2: The Arches",
    t2Desc: "Reconstruct the real order of the arches (Left to Right). Tap an item below, then tap an empty box to place it.",
    romanesque: "Romanesque",
    gothic: "Gothic",
    renaissance: "Renaissance",
    t2PlacedAllImgs: "All images placed",
    t2PlacedAllNames: "All names placed",
    wrongOrder: "Incorrect order or match. Try again!",
    t2Btn: "Confirm Order",
    
    t3Title: "Trial 3: The Altar",
    t3Desc: "Slide the tiles to reconstruct the original image of the altar piece.",
    t3Success: "Altar Restored! Proceeding...",
    t3Keep: "Keep sliding...",
    
    t4Title: "Trial 4: The Secret Code",
    t4Desc: "Look down at the floor, scan the code you find there, and enter the secret word to reveal your next clue.",
    t4Input: "Enter the secret word:",
    wrongWord: "Incorrect word. Keep looking!",
    
    m1Title: "The Map",
    m1Desc: "Use this map to find your next destination within the basilica.",
    
    t5Title: "Trial 5: The Frescoes",
    t5Desc: "Connect the drawings on the wall using these character lists, then enter the hidden code.",
    t5Input: "Enter the code:",
    
    t6Title: "Trial 6: The Virtues",
    t6Desc: "Count the number of letters in the names of the following virtues and enter the numeric sequence.",
    t6Virtue: "Virtue",
    wrongCounts: "Incorrect counts. Try again.",
    
    t7Title: "Trial 7: The Hidden Word",
    t7Desc: "Find the hidden word that leads to the underground ruins.",
    t7Input: "Enter the secret word:",
    
    m2Title: "The Macellum Map",
    m2Desc: "Use this new map to navigate the ancient underground market.",
    m2Btn: "Enter Macellum",
    
    t8Title: "Trial 8: The Macellum",
    t8Desc: "Scan the business icons and order them as they appear on your right while walking down the hall.",
    t8Input: "Enter the 5-digit sequence:",
    macDrycleaner: "Dry Cleaner",
    macLaundry: "Laundry",
    macBakery: "Bakery",
    macFish: "Fish Market",
    macBank: "Bank",
    wrongSequence: "Incorrect sequence. Try again.",
    
    succTitle: "Congratulations!",
    succDesc: "You have successfully completed all the trials and unlocked the secrets of San Lorenzo Maggiore. Thank you for playing!",
    succQuote: "\"You have been magnificent! Now, one last favor: continue forward through the ancient Roman ruins... Fiammetta is waiting for me there.\"",
  },
  it: {
    selectLanguage: "Scegli la tua lingua",
    introTitle: "San Lorenzo Maggiore Escape Room",
    introP1: "Benvenuto nel sistema di lucchetti digitali.",
    introH3: "Come giocare:",
    introLi1: "Ascolta attentamente la tua guida digitale per la storia e gli indizi.",
    introLi2: "Esplora lo spazio fisico intorno a te.",
    introLi3: "Usa questo dispositivo per inserire codici, disporre elementi e risolvere enigmi.",
    introLi4: "Ogni risposta corretta sbloccherà la prova successiva.",
    startBtn: "Inizia il Gioco",
    continueBtn: "Continua",
    verifyBtn: "Verifica",
    
    encTitle: "L'Incontro",
    encDesc: "Ascolta la tua guida digitale e inserisci l'anno dell'incontro.",
    encInput: "Inserisci l'anno:",
    wrongYear: "Anno errato. Riascolta la storia!",
    
    t1Title: "Prova 1: I Pilastri Nascosti",
    t1Desc: "Scansiona i trigger di Artivive per vedere la posizione originale dei pilastri. Trova i numeri nascosti per formare il codice segreto di 4 cifre.",
    t1Input: "Inserisci il codice:",
    wrongCode: "Codice errato. Riprova.",
    
    t2Title: "Prova 2: Gli Archi",
    t2Desc: "Ricostruisci l'ordine reale degli archi (Da sinistra a destra). Tocca un elemento in basso e poi uno spazio vuoto per posizionarlo.",
    romanesque: "Romanico",
    gothic: "Gotico",
    renaissance: "Rinascimentale",
    t2PlacedAllImgs: "Tutte le immagini posizionate",
    t2PlacedAllNames: "Tutti i nomi posizionati",
    wrongOrder: "Ordine o abbinamento errato. Riprova!",
    t2Btn: "Conferma Ordine",
    
    t3Title: "Prova 3: L'Altare",
    t3Desc: "Fai scorrere i tasselli per ricostruire l'immagine originale dell'altare.",
    t3Success: "Altare restaurato! Procedendo...",
    t3Keep: "Continua a far scorrere...",
    
    t4Title: "Prova 4: Il Codice Segreto",
    t4Desc: "Guarda verso il pavimento, scansiona il codice che trovi lì e inserisci la parola segreta per rivelare il tuo prossimo indizio.",
    t4Input: "Inserisci la parola segreta:",
    wrongWord: "Parola errata. Continua a cercare.",
    
    m1Title: "La Mappa",
    m1Desc: "Usa questa mappa per trovare la tua prossima destinazione all'interno della basilica.",
    
    t5Title: "Prova 5: Gli Affreschi",
    t5Desc: "Collega i disegni sul muro usando queste liste di personaggi, poi inserisci il codice nascosto.",
    t5Input: "Inserisci il codice:",
    
    t6Title: "Prova 6: Le Virtù",
    t6Desc: "Conta il numero di lettere nei nomi delle seguenti virtù e inserisci la sequenza numerica.",
    t6Virtue: "Virtù",
    wrongCounts: "Conteggi errati. Riprova.",
    
    t7Title: "Prova 7: La Parola Nascosta",
    t7Desc: "Trova la parola nascosta che conduce alle rovine sotterranee.",
    t7Input: "Inserisci la parola segreta:",
    
    m2Title: "Mappa del Macellum",
    m2Desc: "Usa questa nuova mappa per navigare nell'antico mercato sotterraneo.",
    m2Btn: "Entra nel Macellum",
    
    t8Title: "Prova 8: Il Macellum",
    t8Desc: "Scansiona le icone delle attività commerciali e ordinale come appaiono alla tua destra mentre percorri il corridoio.",
    t8Input: "Inserisci la sequenza di 5 cifre:",
    macDrycleaner: "Tintoria",
    macLaundry: "Lavanderia",
    macBakery: "Panetteria",
    macFish: "Pescheria",
    macBank: "Banca",
    wrongSequence: "Sequenza errata. Riprova.",
    
    succTitle: "Congratulazioni!",
    succDesc: "Hai completato con successo tutte le prove e sbloccato i segreti di San Lorenzo Maggiore. Grazie per aver giocato!",
    succQuote: "\"Sei stato magnifico! Ora, un ultimo favore: prosegui attraverso le antiche rovine romane... Fiammetta mi aspetta lì.\"",
  }
};

export default function App() {
  const [lang, setLang] = useState('es');
  const [screen, setScreen] = useState('language');
  const [showError, setShowError] = useState(false);

  const t = translations[lang];

  // --- IMÁGENES CARGADAS DESDE GITHUB (Para evitar peso y errores) ---
  const BASE_URL = "https://raw.githubusercontent.com/jaimeel1de5/sanlorenzomaggiore/main/";
  const IMG_ALTAR = BASE_URL + "arcopuzzle.png"; 
  const IMG_MAP = BASE_URL + "mapa%201_page-0001.jpg"; 
  const IMG_MAP2 = BASE_URL + "mapa%20mercato_page-0001.jpg"; 
  
  const IMG_ARCH_ROMANESQUE = BASE_URL + "arcoromanico.png"; 
  const IMG_ARCH_GOTHIC = BASE_URL + "arcogotico.png"; 
  const IMG_ARCH_RENAISSANCE = BASE_URL + "arcorenacentista.png";

  const blueFilter = { filter: 'brightness(1.1) sepia(0.5) hue-rotate(190deg) saturate(2)' };

  const [code, setCode] = useState('');

  const [slots, setSlots] = useState([
    { id: 0, img: null, name: null },
    { id: 1, img: null, name: null },
    { id: 2, img: null, name: null }
  ]);
  
  const [invImages, setInvImages] = useState(['gothic', 'renaissance', 'romanesque']);
  const [invNames, setInvNames] = useState(['renaissance', 'gothic', 'romanesque']);
  const [activeItem, setActiveItem] = useState(null);

  const archData = {
    romanesque: { url: IMG_ARCH_ROMANESQUE, labelKey: 'romanesque' },
    gothic: { url: IMG_ARCH_GOTHIC, labelKey: 'gothic' },
    renaissance: { url: IMG_ARCH_RENAISSANCE, labelKey: 'renaissance' }
  };

  const [puzzle, setPuzzle] = useState([0, 2, 4, 3, 1, 8, 6, 7, 5]); 

  const handleKeyPress = (num) => {
    setShowError(false);
    const maxLength = screen === 'trial8' ? 5 : 4;
    if (code.length < maxLength) setCode(prev => prev + num);
  };

  const handleAlphaPress = (letter) => {
    setShowError(false);
    let maxLength = 3; 
    if (screen === 'trial5') maxLength = 4; 
    if (screen === 'trial7') maxLength = 7; 
    if (code.length < maxLength) setCode(prev => prev + letter);
  };

  const handleDelete = () => {
    setCode(prev => prev.slice(0, -1));
    setShowError(false);
  };

  const handleCheckCode = () => {
    if (screen === 'boccaccio') {
      if (code === '1331') {
        setScreen('trial1'); setCode(''); setShowError(false);
      } else {
        setShowError(true); setCode('');
      }
    } else if (screen === 'trial1') {
      if (code === '7124') {
        setScreen('trial2'); setCode(''); setShowError(false);
      } else {
        setShowError(true); setCode('');
      }
    } else if (screen === 'trial6') {
      if (code === '7576') {
        setScreen('trial7'); setCode(''); setShowError(false);
      } else {
        setShowError(true); setCode('');
      }
    } else if (screen === 'trial8') {
      if (code === '72638') {
        setScreen('success'); setCode(''); setShowError(false);
      } else {
        setShowError(true); setCode('');
      }
    }
  };

  const handleCheckAlphaCode = () => {
    if (screen === 'trial4') {
      if (code === 'MAP') {
        setScreen('mapView'); setCode(''); setShowError(false);
      } else {
        setShowError(true); setCode('');
      }
    } else if (screen === 'trial5') {
      if (code === 'PACE') {
        setScreen('trial6'); setCode(''); setShowError(false);
      } else {
        setShowError(true); setCode('');
      }
    } else if (screen === 'trial7') {
      if (code === 'MERCATO') {
        setScreen('mapView2'); setCode(''); setShowError(false);
      } else {
        setShowError(true); setCode('');
      }
    }
  };

  const handleInventoryTap = (type, value) => {
    setActiveItem({ type, value });
    setShowError(false);
  };

  const handleSlotTap = (index, type) => {
    setShowError(false);
    if (activeItem && activeItem.type === type) {
      const newSlots = [...slots];
      const previousValue = newSlots[index][type];
      newSlots[index][type] = activeItem.value;
      setSlots(newSlots);

      if (type === 'img') {
        setInvImages(prev => {
          const next = prev.filter(i => i !== activeItem.value);
          if (previousValue) next.push(previousValue);
          return next;
        });
      } else {
        setInvNames(prev => {
          const next = prev.filter(n => n !== activeItem.value);
          if (previousValue) next.push(previousValue);
          return next;
        });
      }
      setActiveItem(null);
    } 
    else if (!activeItem && slots[index][type]) {
      const valueToReturn = slots[index][type];
      const newSlots = [...slots];
      newSlots[index][type] = null;
      setSlots(newSlots);

      if (type === 'img') setInvImages(prev => [...prev, valueToReturn]);
      if (type === 'name') setInvNames(prev => [...prev, valueToReturn]);
    }
  };

  const handleCheckArches = () => {
    const correctOrder = ['romanesque', 'gothic', 'renaissance'];
    const isCorrect = slots.every((slot, index) => {
      return slot.img === correctOrder[index] && slot.name === archData[correctOrder[index]].labelKey;
    });

    if (isCorrect) {
      setScreen('trial3');
      setShowError(false);
    } else {
      setShowError(true);
    }
  };

  const handlePuzzleClick = (index) => {
    const emptyIndex = puzzle.indexOf(8);
    const row = Math.floor(index / 3);
    const col = index % 3;
    const emptyRow = Math.floor(emptyIndex / 3);
    const emptyCol = emptyIndex % 3;

    const isAdjacent = Math.abs(row - emptyRow) + Math.abs(col - emptyCol) === 1;
    
    if (isAdjacent) {
      const newPuzzle = [...puzzle];
      newPuzzle[emptyIndex] = puzzle[index];
      newPuzzle[index] = 8;
      setPuzzle(newPuzzle);
    }
  };

  const getBgPos = (value) => {
    if (value === 8) return '0% 0%';
    const x = (value % 3) * 50;
    const y = Math.floor(value / 3) * 50;
    return `${x}% ${y}%`;
  };

  useEffect(() => {
    if (screen === 'trial3') {
      const isSolved = puzzle.every((val, index) => val === index);
      if (isSolved) {
        const timer = setTimeout(() => {
          setScreen('trial4');
          setCode('');
        }, 800);
        return () => clearTimeout(timer);
      }
    }
  }, [puzzle, screen]);

  const renderLanguageSelection = () => (
    <div className="h-full flex flex-col bg-white">
      <div className="flex-shrink-0 flex items-center justify-center border-b-4 border-blue-600 p-6 bg-blue-50" style={{ height: '33.33%' }}>
        <Globe size={80} className="text-blue-600" strokeWidth={2} />
      </div>
      <div className="flex-grow flex flex-col items-center justify-center p-6 gap-4">
        <h2 className="text-xl font-black mb-6 text-blue-600 uppercase tracking-wide text-center">
          Language / Idioma / Lingua
        </h2>
        
        <button onClick={() => { setLang('it'); setScreen('intro'); }} className="w-full py-4 text-xl font-black bg-white text-blue-600 border-4 border-blue-600 hover:bg-blue-600 hover:text-white active:scale-95 transition-all rounded-xl uppercase tracking-wider">
          Italiano
        </button>
        <button onClick={() => { setLang('en'); setScreen('intro'); }} className="w-full py-4 text-xl font-black bg-white text-blue-600 border-4 border-blue-600 hover:bg-blue-600 hover:text-white active:scale-95 transition-all rounded-xl uppercase tracking-wider">
          English
        </button>
        <button onClick={() => { setLang('es'); setScreen('intro'); }} className="w-full py-4 text-xl font-black bg-white text-blue-600 border-4 border-blue-600 hover:bg-blue-600 hover:text-white active:scale-95 transition-all rounded-xl uppercase tracking-wider">
          Español
        </button>
      </div>
    </div>
  );

  const renderIntro = () => (
    <div className="h-full flex flex-col bg-white">
      <div className="flex-shrink-0 flex items-center justify-center border-b-4 border-blue-600 p-6 bg-blue-50" style={{ height: '33.33%' }}>
        <Unlock size={80} className="text-blue-600" strokeWidth={2} />
      </div>
      <div className="flex-grow overflow-y-auto p-6">
        <h2 className="text-2xl font-black mb-4 text-blue-600 uppercase tracking-wide">{t.introTitle}</h2>
        <div className="space-y-4 text-blue-600 font-medium text-sm leading-relaxed">
          <p>{t.introP1}</p>
          <h3 className="font-bold uppercase text-xs tracking-widest mt-4">{t.introH3}</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li>{t.introLi1}</li>
            <li>{t.introLi2}</li>
            <li>{t.introLi3}</li>
            <li>{t.introLi4}</li>
          </ul>
        </div>
      </div>
      <div className="flex-shrink-0 p-4 border-t-4 border-blue-600 bg-white">
        <button onClick={() => setScreen('boccaccio')} className="w-full py-4 flex items-center justify-center gap-3 text-lg font-bold bg-blue-600 text-white rounded-xl uppercase tracking-wider active:scale-95 transition-all shadow-lg">
          {t.startBtn} <ArrowRight size={20} strokeWidth={3} />
        </button>
      </div>
    </div>
  );

  const renderKeypadScreen = (title, description, inputLabel, errorMsg) => (
    <div className="h-full flex flex-col bg-white">
      <div className="flex-grow overflow-y-auto p-4 sm:p-5">
        <div className="mb-6 text-center border-b-4 border-blue-600 pb-4">
          <h2 className="text-xl font-black text-blue-600 mb-2 uppercase tracking-widest">{title}</h2>
          <p className="text-blue-600 font-medium text-sm">{description}</p>
        </div>

        <div className="mb-2">
          <p className="text-center font-bold text-blue-600 mb-3 uppercase tracking-wider text-xs">
            {inputLabel}
          </p>
          <div className="flex justify-center gap-2">
            {[0, 1, 2, 3].map((index) => (
              <div key={index} className={`w-14 h-16 flex items-center justify-center text-3xl font-black rounded-xl border-4 transition-colors ${code[index] ? 'border-blue-600 text-blue-600' : 'border-blue-300 text-transparent'} ${showError ? 'border-red-500 text-red-500' : ''}`}>
                {code[index] || '0'}
              </div>
            ))}
          </div>
          {showError && (
            <div className="mt-4 p-3 border-4 border-red-500 text-red-600 rounded-xl flex items-center gap-2 font-bold animate-pulse text-xs">
              <AlertCircle size={20} strokeWidth={3} className="shrink-0" />
              <p>{errorMsg}</p>
            </div>
          )}
        </div>
      </div>

      <div className="flex-shrink-0 p-4 border-t-4 border-blue-600 bg-stone-50">
        <div className="grid grid-cols-3 gap-2 mb-4">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <button key={num} onClick={() => handleKeyPress(num.toString())} className="py-3 text-xl font-black border-4 border-blue-600 text-blue-600 bg-white hover:bg-blue-600 hover:text-white rounded-xl active:scale-95 transition-all">
              {num}
            </button>
          ))}
          <div className="col-span-1"></div>
          <button onClick={() => handleKeyPress('0')} className="py-3 text-xl font-black border-4 border-blue-600 text-blue-600 bg-white hover:bg-blue-600 hover:text-white rounded-xl active:scale-95 transition-all">
            0
          </button>
          <button onClick={handleDelete} className="py-3 flex items-center justify-center border-4 border-blue-600 text-blue-600 bg-white hover:bg-blue-600 hover:text-white rounded-xl active:scale-95 transition-all">
            <Delete size={24} strokeWidth={3} />
          </button>
        </div>
        <button onClick={handleCheckCode} disabled={code.length !== 4} className={`w-full py-3 text-lg font-black rounded-xl border-4 flex items-center justify-center gap-3 transition-all uppercase tracking-widest ${code.length === 4 ? 'border-blue-600 bg-blue-600 text-white active:scale-95 shadow-lg' : 'border-blue-300 text-blue-400 bg-transparent cursor-not-allowed'}`}>
          {code.length === 4 ? <Unlock size={20} strokeWidth={3} /> : <Lock size={20} strokeWidth={3} />} {t.verifyBtn}
        </button>
      </div>
    </div>
  );

  const renderTrial2 = () => {
    const isReadyToCheck = slots.every(s => s.img !== null && s.name !== null);
    return (
      <div className="h-full flex flex-col bg-white">
        <div className="p-4 shrink-0 border-b-4 border-blue-600 text-center">
          <h2 className="text-xl font-black text-blue-600 mb-2 uppercase tracking-widest">{t.t2Title}</h2>
          <p className="text-blue-600 text-xs font-medium leading-tight">{t.t2Desc}</p>
        </div>
        
        <div className="flex-grow flex flex-col p-4 overflow-y-auto gap-4">
          <div className="flex gap-2 shrink-0 h-32 sm:h-36">
            {slots.map((slot, index) => (
              <div key={index} className="flex-1 flex flex-col gap-2">
                <button onClick={() => handleSlotTap(index, 'img')} className={`flex-1 border-4 rounded-xl flex items-center justify-center overflow-hidden transition-all relative ${activeItem?.type === 'img' && !slot.img ? 'border-dashed border-blue-600 bg-blue-50 animate-pulse' : 'border-blue-600 bg-white'}`}>
                  {slot.img ? <img src={archData[slot.img].url} alt="Arch" className="w-full h-full object-cover" style={{ ...blueFilter, mixBlendMode: 'multiply' }} /> : <ImageIcon className="text-blue-300" size={24} />}
                </button>
                <button onClick={() => handleSlotTap(index, 'name')} className={`h-10 border-4 rounded-xl flex items-center justify-center font-bold text-xs transition-all ${activeItem?.type === 'name' && !slot.name ? 'border-dashed border-blue-600 bg-blue-50 animate-pulse text-blue-600' : 'border-blue-600 text-blue-600'}`}>
                  {slot.name ? t[slot.name] : <Type className="text-blue-300" size={16} />}
                </button>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <div className="border-4 border-blue-200 rounded-xl p-2 flex gap-2 items-center overflow-x-auto h-20 sm:h-24">
              {invImages.length === 0 && <span className="w-full text-center text-blue-400 font-medium text-xs">{t.t2PlacedAllImgs}</span>}
              {invImages.map(imgId => (
                <button key={imgId} onClick={() => handleInventoryTap('img', imgId)} className={`h-full w-20 shrink-0 rounded-lg border-2 overflow-hidden transition-all ${activeItem?.value === imgId ? 'border-blue-600 ring-2 ring-blue-300 scale-105' : 'border-blue-600'}`}>
                  <img src={archData[imgId].url} alt="Arch choice" className="w-full h-full object-cover" style={{ ...blueFilter, mixBlendMode: 'multiply' }} />
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 justify-center">
              {invNames.length === 0 && <span className="w-full text-center text-blue-400 font-medium text-xs">{t.t2PlacedAllNames}</span>}
              {invNames.map(nameKey => (
                <button key={nameKey} onClick={() => handleInventoryTap('name', nameKey)} className={`px-3 py-1.5 border-4 rounded-xl font-bold text-sm transition-all ${activeItem?.value === nameKey ? 'border-blue-600 bg-blue-600 text-white scale-105' : 'border-blue-600 text-blue-600 hover:bg-blue-100'}`}>
                  {t[nameKey]}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 shrink-0 border-t-4 border-blue-600 bg-stone-50">
          {showError && (
             <div className="mb-3 p-2 border-4 border-red-500 text-red-600 rounded-xl flex items-center gap-2 font-bold text-xs">
               <AlertCircle size={16} strokeWidth={3} />
               <p>{t.wrongOrder}</p>
             </div>
          )}
          <button onClick={handleCheckArches} disabled={!isReadyToCheck} className={`w-full py-3 text-lg font-black rounded-xl border-4 flex items-center justify-center gap-3 transition-all uppercase tracking-widest ${isReadyToCheck ? 'border-blue-600 bg-blue-600 text-white active:scale-95 shadow-lg' : 'border-blue-300 text-blue-400 bg-transparent cursor-not-allowed'}`}>
            {isReadyToCheck ? <Unlock size={20} strokeWidth={3} /> : <Lock size={20} strokeWidth={3} />} {t.t2Btn}
          </button>
        </div>
      </div>
    );
  };

  const renderTrial3 = () => {
    return (
      <div className="h-full flex flex-col bg-white">
        <div className="p-4 shrink-0 border-b-4 border-blue-600 text-center">
          <h2 className="text-xl font-black text-blue-600 mb-2 uppercase tracking-widest">{t.t3Title}</h2>
          <p className="text-blue-600 text-sm font-medium leading-tight">{t.t3Desc}</p>
        </div>
        
        <div className="flex-grow flex items-center justify-center p-6 bg-blue-50">
          <div className="w-full aspect-square border-4 border-blue-600 bg-blue-600 grid grid-cols-3 gap-1 p-1 rounded-xl shadow-inner">
            {puzzle.map((val, index) => (
              <div 
                key={index}
                onClick={() => handlePuzzleClick(index)}
                className={`relative w-full h-full rounded-sm transition-all duration-200 flex items-center justify-center ${val === 8 ? 'opacity-0 cursor-default' : 'bg-white cursor-pointer hover:opacity-90 active:scale-95'}`}
                style={{
                  backgroundImage: val !== 8 ? `url(${IMG_ALTAR})` : 'none',
                  backgroundSize: '300% 300%',
                  backgroundPosition: getBgPos(val)
                }}
              >
                {val !== 8 && (
                  <span className="text-blue-600 font-black text-2xl sm:text-4xl px-3 py-1 rounded-lg shadow-sm pointer-events-none" style={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(4px)' }}>
                    {val + 1}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
        
        <div className="p-4 shrink-0 border-t-4 border-blue-600 bg-stone-50 flex items-center justify-center text-center">
           <p className="text-blue-600 font-bold text-sm uppercase tracking-widest animate-pulse">
             {puzzle.every((val, i) => val === i) ? t.t3Success : t.t3Keep}
           </p>
        </div>
      </div>
    );
  };

  const renderMapView = (title, desc, img, proceedAction, btnText) => (
    <div className="h-full flex flex-col bg-white">
      <div className="p-4 shrink-0 border-b-4 border-blue-600 text-center">
        <h2 className="text-xl font-black text-blue-600 mb-2 uppercase tracking-widest">{title}</h2>
        <p className="text-blue-600 text-xs font-medium leading-tight">{desc}</p>
      </div>
      <div className="flex-grow flex items-center justify-center p-6 bg-blue-50 overflow-hidden">
         <img src={img} alt="Map" className="w-full h-full object-contain border-4 border-blue-600 rounded-xl shadow-lg" style={{ ...blueFilter, mixBlendMode: 'multiply' }} />
      </div>
      <div className="p-4 shrink-0 border-t-4 border-blue-600 bg-white">
        <button onClick={() => setScreen(proceedAction)} className="w-full py-4 flex items-center justify-center gap-3 text-lg font-bold bg-blue-600 text-white rounded-xl uppercase tracking-wider active:scale-95 transition-all shadow-lg">
          {btnText} <ArrowRight size={20} strokeWidth={3} />
        </button>
      </div>
    </div>
  );

  const renderAlphaKeyboard = (expectedCodeLength) => {
    const keyboardRows = [
      ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
      ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
      ['Z', 'X', 'C', 'V', 'B', 'N', 'M']
    ];

    return (
      <div className="flex-shrink-0 p-2 sm:p-4 border-t-4 border-blue-600 bg-stone-50">
        <div className="flex flex-col gap-1 sm:gap-2 mb-4 w-full" style={{ maxWidth: '100%' }}>
          {keyboardRows.map((row, rowIndex) => (
            <div key={rowIndex} className="flex justify-center gap-1 w-full">
              {row.map((letter) => (
                <button
                  key={letter}
                  onClick={() => handleAlphaPress(letter)}
                  className="flex-1 py-3 text-sm sm:text-base font-black border-2 sm:border-4 border-blue-600 text-blue-600 bg-white hover:bg-blue-600 hover:text-white rounded-lg active:scale-95 transition-all flex items-center justify-center"
                  style={{ minWidth: '1.5rem' }}
                >
                  {letter}
                </button>
              ))}
            </div>
          ))}
          <div className="flex justify-center mt-2">
             <button onClick={handleDelete} className="px-8 py-3 flex items-center justify-center border-4 border-blue-600 text-blue-600 bg-white hover:bg-blue-600 hover:text-white rounded-xl active:scale-95 transition-all">
              <Delete size={24} strokeWidth={3} />
            </button>
          </div>
        </div>
        
        <button onClick={handleCheckAlphaCode} disabled={code.length !== expectedCodeLength} className={`w-full py-3 text-lg font-black rounded-xl border-4 flex items-center justify-center gap-3 transition-all uppercase tracking-widest ${code.length === expectedCodeLength ? 'border-blue-600 bg-blue-600 text-white active:scale-95 shadow-lg' : 'border-blue-300 text-blue-400 bg-transparent cursor-not-allowed'}`}>
          {code.length === expectedCodeLength ? <Unlock size={20} strokeWidth={3} /> : <Lock size={20} strokeWidth={3} />} {t.verifyBtn}
        </button>
      </div>
    );
  };

  const renderTrial4And7 = (title, desc, inputLabel, wrongMsg, expectedLength) => (
    <div className="h-full flex flex-col bg-white">
      <div className="flex-grow overflow-y-auto p-4 sm:p-5">
        <div className="mb-6 text-center border-b-4 border-blue-600 pb-4">
          <h2 className="text-xl font-black text-blue-600 mb-2 uppercase tracking-widest">{title}</h2>
          <p className="text-blue-600 font-medium text-sm">{desc}</p>
        </div>

        <div className="mb-2">
          <p className="text-center font-bold text-blue-600 mb-3 uppercase tracking-wider text-xs">{inputLabel}</p>
          <div className="flex justify-center gap-1 sm:gap-2">
            {Array.from({ length: expectedLength }).map((_, index) => (
              <div key={index} className={`w-8 h-10 sm:w-10 sm:h-12 md:w-12 md:h-16 flex items-center justify-center text-xl sm:text-2xl font-black rounded-lg sm:rounded-xl border-4 transition-colors ${code[index] ? 'border-blue-600 text-blue-600' : 'border-blue-300 text-transparent'} ${showError ? 'border-red-500 text-red-500' : ''}`}>
                {code[index] || ''}
              </div>
            ))}
          </div>
          {showError && (
            <div className="mt-4 p-3 border-4 border-red-500 text-red-600 rounded-xl flex items-center justify-center gap-2 font-bold animate-pulse text-xs">
              <AlertCircle size={20} strokeWidth={3} className="shrink-0" />
              <p>{wrongMsg}</p>
            </div>
          )}
        </div>
      </div>
      {renderAlphaKeyboard(expectedLength)}
    </div>
  );

  const renderTrial5 = () => {
    const characterLists = [
      ["Agniesa", "Berardus Mar", "Donulus", "Luchesius"],
      ["Guglielmus Varro", "Alexander Dales", "Franciscus D Marion"],
      ["Franciscus Jonesis", "Joannes Amuro", "Alexap"],
      ["Blaca Primogen", "Elisabet", "Federicus", "Fernandus", "Ludovicus"]
    ];

    return (
      <div className="h-full flex flex-col bg-white">
        <div className="p-4 shrink-0 border-b-4 border-blue-600 text-center">
          <h2 className="text-xl font-black text-blue-600 mb-2 uppercase tracking-widest">{t.t5Title}</h2>
          <p className="text-blue-600 text-xs font-medium leading-tight">{t.t5Desc}</p>
        </div>
        
        <div className="flex-grow overflow-y-auto p-4 sm:p-6 bg-blue-50 flex flex-col items-center gap-3">
          {characterLists.map((list, listIndex) => (
            <React.Fragment key={listIndex}>
              <div className="w-full border-4 border-blue-600 bg-white rounded-xl p-4 shadow-sm">
                <ol className="list-decimal list-inside text-blue-600 font-bold text-sm sm:text-base space-y-1">
                  {list.map((character, charIndex) => (
                    <li key={charIndex}>{character}</li>
                  ))}
                </ol>
              </div>
              
              {listIndex < characterLists.length - 1 && (
                <div className="flex items-center justify-center shrink-0">
                  <ArrowDown size={32} className="text-blue-600" strokeWidth={3} />
                </div>
              )}
            </React.Fragment>
          ))}
          
          <div className="w-full mt-4 pt-4 border-t-4 border-blue-300">
            <p className="text-center font-bold text-blue-600 mb-3 uppercase tracking-wider text-xs">{t.t5Input}</p>
            <div className="flex justify-center gap-2">
              {[0, 1, 2, 3].map((index) => (
                <div key={index} className={`w-12 h-14 sm:w-14 sm:h-16 flex items-center justify-center text-2xl sm:text-3xl font-black rounded-xl border-4 transition-colors ${code[index] ? 'border-blue-600 text-blue-600' : 'border-blue-300 text-transparent'} ${showError ? 'border-red-500 text-red-500' : ''}`}>
                  {code[index] || ''}
                </div>
              ))}
            </div>
            {showError && (
              <div className="mt-4 p-3 border-4 border-red-500 text-red-600 rounded-xl flex items-center justify-center gap-2 font-bold animate-pulse text-xs">
                <AlertCircle size={20} strokeWidth={3} className="shrink-0" />
                <p>{t.wrongWord}</p>
              </div>
            )}
          </div>
        </div>

        {renderAlphaKeyboard(4)}
      </div>
    );
  };

  const renderTrial6 = () => {
    return (
      <div className="h-full flex flex-col bg-white">
        <div className="flex-grow overflow-y-auto p-4 sm:p-5">
          <div className="mb-6 text-center border-b-4 border-blue-600 pb-4">
            <h2 className="text-xl font-black text-blue-600 mb-2 uppercase tracking-widest">{t.t6Title}</h2>
            <p className="text-blue-600 font-medium text-sm">{t.t6Desc}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6 mb-4">
            {[1, 2, 3, 4].map((num, idx) => (
              <div key={num} className="flex flex-col items-center gap-3">
                <div className="w-28 h-20 sm:w-32 sm:h-24 rounded-full border-4 border-blue-600 flex items-center justify-center bg-blue-50 shadow-sm text-center px-2">
                  <span className="font-bold text-blue-600 text-sm uppercase tracking-wide">{t.t6Virtue} {num}</span>
                </div>
                <div className={`w-14 h-16 flex items-center justify-center text-3xl font-black rounded-xl border-4 transition-colors ${code[idx] ? 'border-blue-600 text-blue-600' : 'border-blue-300 text-transparent'} ${showError ? 'border-red-500 text-red-500' : ''}`}>
                  {code[idx] || '0'}
                </div>
              </div>
            ))}
          </div>

          {showError && (
            <div className="mt-4 p-3 border-4 border-red-500 text-red-600 rounded-xl flex items-center gap-2 font-bold animate-pulse text-xs justify-center">
              <AlertCircle size={20} strokeWidth={3} className="shrink-0" />
              <p>{t.wrongCounts}</p>
            </div>
          )}
        </div>

        <div className="flex-shrink-0 p-4 border-t-4 border-blue-600 bg-stone-50">
          <div className="grid grid-cols-3 gap-2 mb-4">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
              <button key={num} onClick={() => handleKeyPress(num.toString())} className="py-3 text-xl font-black border-4 border-blue-600 text-blue-600 bg-white hover:bg-blue-600 hover:text-white rounded-xl active:scale-95 transition-all">
                {num}
              </button>
            ))}
            <div className="col-span-1"></div>
            <button onClick={() => handleKeyPress('0')} className="py-3 text-xl font-black border-4 border-blue-600 text-blue-600 bg-white hover:bg-blue-600 hover:text-white rounded-xl active:scale-95 transition-all">
              0
            </button>
            <button onClick={handleDelete} className="py-3 flex items-center justify-center border-4 border-blue-600 text-blue-600 bg-white hover:bg-blue-600 hover:text-white rounded-xl active:scale-95 transition-all">
              <Delete size={24} strokeWidth={3} />
            </button>
          </div>
          <button onClick={handleCheckCode} disabled={code.length !== 4} className={`w-full py-3 text-lg font-black rounded-xl border-4 flex items-center justify-center gap-3 transition-all uppercase tracking-widest ${code.length === 4 ? 'border-blue-600 bg-blue-600 text-white active:scale-95 shadow-lg' : 'border-blue-300 text-blue-400 bg-transparent cursor-not-allowed'}`}>
            {code.length === 4 ? <Unlock size={20} strokeWidth={3} /> : <Lock size={20} strokeWidth={3} />} {t.verifyBtn}
          </button>
        </div>
      </div>
    );
  };

  const renderTrial8 = () => {
    // La leyenda se adapta dinámicamente al idioma elegido
    const macellumLegend = [
      { key: 'macDrycleaner', val: '3' },
      { key: 'macLaundry', val: '6' },
      { key: 'macBakery', val: '2' },
      { key: 'macFish', val: '8' },
      { key: 'macBank', val: '7' }
    ];

    return (
      <div className="h-full flex flex-col bg-white">
        <div className="flex-grow overflow-y-auto p-4 sm:p-5">
          <div className="mb-6 text-center border-b-4 border-blue-600 pb-4">
            <h2 className="text-xl font-black text-blue-600 mb-2 uppercase tracking-widest">{t.t8Title}</h2>
            <p className="text-blue-600 font-medium text-sm">{t.t8Desc}</p>
          </div>

          <div className="mb-6 flex justify-center">
            <div className="border-4 border-blue-600 rounded-xl p-4 bg-blue-50 w-full mx-auto shadow-sm" style={{ maxWidth: '320px' }}>
              <ul className="text-blue-600 font-bold text-sm space-y-2">
                {macellumLegend.map((item, idx) => (
                  <li key={idx} className={`flex justify-between items-center ${idx < 4 ? 'border-b-2 border-blue-200 pb-1' : ''}`}>
                    <span className="uppercase tracking-wider">{t[item.key]}</span>
                    <span className="text-xl">{item.val}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mb-2">
            <p className="text-center font-bold text-blue-600 mb-3 uppercase tracking-wider text-xs">{t.t8Input}</p>
            <div className="flex justify-center gap-1 sm:gap-2">
              {[0, 1, 2, 3, 4].map((index) => (
                <div key={index} className={`w-10 h-12 sm:w-12 sm:h-16 flex items-center justify-center text-2xl sm:text-3xl font-black rounded-xl border-4 transition-colors ${code[index] ? 'border-blue-600 text-blue-600' : 'border-blue-300 text-transparent'} ${showError ? 'border-red-500 text-red-500' : ''}`}>
                  {code[index] || '0'}
                </div>
              ))}
            </div>
            {showError && (
              <div className="mt-4 p-3 border-4 border-red-500 text-red-600 rounded-xl flex items-center justify-center gap-2 font-bold animate-pulse text-xs">
                <AlertCircle size={20} strokeWidth={3} className="shrink-0" />
                <p>{t.wrongSequence}</p>
              </div>
            )}
          </div>
        </div>

        <div className="flex-shrink-0 p-4 border-t-4 border-blue-600 bg-stone-50">
          <div className="grid grid-cols-3 gap-2 mb-4">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
              <button key={num} onClick={() => handleKeyPress(num.toString())} className="py-3 text-xl font-black border-4 border-blue-600 text-blue-600 bg-white hover:bg-blue-600 hover:text-white rounded-xl active:scale-95 transition-all">
                {num}
              </button>
            ))}
            <div className="col-span-1"></div>
            <button onClick={() => handleKeyPress('0')} className="py-3 text-xl font-black border-4 border-blue-600 text-blue-600 bg-white hover:bg-blue-600 hover:text-white rounded-xl active:scale-95 transition-all">
              0
            </button>
            <button onClick={handleDelete} className="py-3 flex items-center justify-center border-4 border-blue-600 text-blue-600 bg-white hover:bg-blue-600 hover:text-white rounded-xl active:scale-95 transition-all">
              <Delete size={24} strokeWidth={3} />
            </button>
          </div>
          <button onClick={handleCheckCode} disabled={code.length !== 5} className={`w-full py-3 text-lg font-black rounded-xl border-4 flex items-center justify-center gap-3 transition-all uppercase tracking-widest ${code.length === 5 ? 'border-blue-600 bg-blue-600 text-white active:scale-95 shadow-lg' : 'border-blue-300 text-blue-400 bg-transparent cursor-not-allowed'}`}>
            {code.length === 5 ? <Unlock size={20} strokeWidth={3} /> : <Lock size={20} strokeWidth={3} />} {t.verifyBtn}
          </button>
        </div>
      </div>
    );
  };

  const renderSuccess = () => (
    <div className="h-full bg-blue-600 flex flex-col items-center justify-center p-6 text-white text-center">
      <div className="w-24 h-24 bg-white text-blue-600 rounded-full flex items-center justify-center mx-auto mb-8 border-4 border-white shadow-xl">
        <Unlock size={48} strokeWidth={3} />
      </div>
      <h2 className="text-2xl sm:text-3xl font-black mb-4 uppercase tracking-widest drop-shadow-md break-words w-full">{t.succTitle}</h2>
      <p className="text-white sm:text-lg font-medium leading-relaxed mb-8 opacity-90">
        {t.succDesc}
      </p>
      <div className="bg-white text-blue-600 p-5 rounded-xl border-4 border-white font-bold text-sm sm:text-base leading-snug shadow-2xl relative">
        {t.succQuote}
      </div>
    </div>
  );

  const renderScreen = () => {
    switch (screen) {
      case 'language': return renderLanguageSelection();
      case 'intro': return renderIntro();
      case 'boccaccio': return renderKeypadScreen(t.encTitle, t.encDesc, t.encInput, t.wrongYear);
      case 'trial1': return renderKeypadScreen(t.t1Title, t.t1Desc, t.t1Input, t.wrongCode);
      case 'trial2': return renderTrial2();
      case 'trial3': return renderTrial3();
      case 'trial4': return renderTrial4And7(t.t4Title, t.t4Desc, t.t4Input, t.wrongWord, 3);
      case 'mapView': return renderMapView(t.m1Title, t.m1Desc, IMG_MAP, 'trial5', t.continueBtn);
      case 'trial5': return renderTrial5();
      case 'trial6': return renderTrial6();
      case 'trial7': return renderTrial4And7(t.t7Title, t.t7Desc, t.t7Input, t.wrongWord, 7);
      case 'mapView2': return renderMapView(t.m2Title, t.m2Desc, IMG_MAP2, 'trial8', t.m2Btn);
      case 'trial8': return renderTrial8();
      case 'success': return renderSuccess();
      default: return renderLanguageSelection();
    }
  };

  return (
    <div className="fixed inset-0 bg-stone-900 flex items-center justify-center p-2 sm:p-6 font-sans selection:bg-blue-600 selection:text-white">
      <div 
        className="relative bg-white border-4 sm:border-8 border-blue-600 rounded-3xl overflow-hidden flex flex-col"
        style={{
          width: '100%',
          maxWidth: '420px',
          aspectRatio: '9/16',
          maxHeight: '100%',
          boxShadow: '0 0 50px rgba(37, 99, 235, 0.3)'
        }}
      >
        {renderScreen()}
      </div>
    </div>
  );
}