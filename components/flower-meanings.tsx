"use client"

import { Card } from "@/components/ui/card"
import { Heart, Sparkles, BookOpen } from "lucide-react"
import { useState } from "react"

const flowerMeanings = [
  {
    name: "Gerberas Amarillas",
    meaning: "Alegría y amistad verdadera",
    description: "Eres la alegría que ilumina mis días, mi Luna brillante",
    poem: "Amarilla como el sol que me despierta,\nLuna que en mis noches siempre alerta,\nTu risa es música en mi corazón,\nEres mi luz, mi dulce canción.",
    color: "bg-yellow-100 border-yellow-300",
    emoji: "🌻",
  },
  {
    name: "Girasoles Dorados",
    meaning: "Adoración y lealtad eterna",
    description: "Como el girasol sigue al sol, yo te sigo a ti, mi Mora",
    poem: "Girasol dorado que busca tu luz,\nMora Luna, eres mi cruz,\nSiempre hacia ti mi rostro giro,\nEres mi amor, mi suspiro.",
    color: "bg-yellow-200 border-yellow-400",
    emoji: "🌻",
  },
  {
    name: "Rosas Amarillas",
    meaning: "Amistad profunda y cariño sincero",
    description: "Antes de amarte, te admiré, mi Principessa",
    poem: "Rosa amarilla de amistad pura,\nPrincipessa de mi ternura,\nAntes de amor, fue admiración,\nAhora eres mi corazón.",
    color: "bg-amber-100 border-amber-300",
    emoji: "🌹",
  },
  {
    name: "Tulipanes Amarillos",
    meaning: "Esperanza y amor radiante",
    description: "Eres mi esperanza de un amor verdadero",
    poem: "Tulipán amarillo de esperanza,\nEres mi dulce confianza,\nEn ti veo mi futuro brillar,\nMora Luna, te quiero amar.",
    color: "bg-yellow-50 border-yellow-200",
    emoji: "🌷",
  },
  {
    name: "Margaritas Amarillas",
    meaning: "Inocencia y nuevos comienzos",
    description: "Contigo quiero comenzar una nueva historia",
    poem: "Margarita de pétalos dorados,\nJuntos seremos enamorados,\nNuevo comienzo, nueva historia,\nEres mi amor, mi gloria.",
    color: "bg-yellow-100 border-yellow-300",
    emoji: "🌼",
  },
  {
    name: "Crisantemos Amarillos",
    meaning: "Optimismo y alegría de vivir",
    description: "Tu optimismo contagioso me llena de vida",
    poem: "Crisantemo de oro brillante,\nEres mi sol radiante,\nTu optimismo me da vida,\nEres mi luz preferida.",
    color: "bg-amber-50 border-amber-200",
    emoji: "🌸",
  },
  {
    name: "Gerberas Rosas",
    meaning: "Admiración y gratitud profunda",
    description: "Mi admiración por ti crece cada día, mi Mora dulce",
    poem: "Rosa como tus mejillas cuando sonríes,\nMora de mis sueños, luz que me guías,\nEn cada pétalo veo tu belleza,\nEres mi amor, mi dulce princesa.",
    color: "bg-pink-100 border-pink-300",
    emoji: "🌸",
  },
  {
    name: "Gerberas Naranjas",
    meaning: "Entusiasmo y energía positiva",
    description: "Tu energía contagiosa me llena de vida, Principessa",
    poem: "Naranja como el atardecer contigo,\nPrincipessa hermosa, mi mejor abrigo,\nTu energía enciende mi alma entera,\nEres mi fuego, mi primavera.",
    color: "bg-orange-100 border-orange-300",
    emoji: "🧡",
  },
  {
    name: "Gerberas Blancas",
    meaning: "Pureza y nuevos comienzos",
    description: "Contigo quiero escribir una nueva historia de amor",
    poem: "Blanca como la pureza de tu alma,\nEres quien mi corazón calma,\nJuntos escribiremos nuestra historia,\nTú eres mi amor, mi gloria.",
    color: "bg-white border-gray-300",
    emoji: "🤍",
  },
  {
    name: "Gerberas Azules",
    meaning: "Tranquilidad y confianza",
    description: "En ti encuentro la paz que mi alma necesita",
    poem: "Azul como el cielo donde vuelas,\nEres paz en mis noches de velas,\nEn ti confío mi corazón,\nEres mi calma, mi bendición.",
    color: "bg-blue-100 border-blue-300",
    emoji: "💙",
  },
  {
    name: "Rosas Rojas",
    meaning: "Amor apasionado y eterno",
    description: "Mi amor por ti arde como fuego eterno",
    poem: "Roja pasión que en mi pecho late,\nMora Luna, tu amor me rescate,\nCada espina vale por tu beso,\nEres mi amor, mi dulce embeleso.",
    color: "bg-red-100 border-red-300",
    emoji: "🌹",
  },
  {
    name: "Tulipanes Morados",
    meaning: "Amor verdadero y devoción",
    description: "Mi devoción hacia ti es infinita, Principessa",
    poem: "Morado real como tu elegancia,\nPrincipessa de mi constancia,\nTulipán que florece en mi jardín,\nEres mi amor sin fin.",
    color: "bg-purple-100 border-purple-300",
    emoji: "🌷",
  },
  {
    name: "Lirios Blancos",
    meaning: "Pureza del alma y renacimiento",
    description: "Contigo renazco cada día, mi amor",
    poem: "Lirio blanco de pureza divina,\nEres mi luz, mi medicina,\nCada día contigo renazco,\nEn tu amor me embarco.",
    color: "bg-slate-50 border-slate-200",
    emoji: "🪷",
  },
  {
    name: "Orquídeas Rosadas",
    meaning: "Belleza refinada y amor delicado",
    description: "Tu belleza es como una orquídea rara y preciosa",
    poem: "Orquídea rara de belleza única,\nMora Luna, mi música,\nDelicada como tu sonrisa,\nEres mi amor, mi brisa.",
    color: "bg-pink-50 border-pink-200",
    emoji: "🌺",
  },
  {
    name: "Margaritas",
    meaning: "Inocencia y amor puro",
    description: "Tu inocencia me enamora cada día más",
    poem: "Margarita de pétalos puros,\nPrincipessa de amores seguros,\nEn tu inocencia encuentro paz,\nEres mi amor, mi solaz.",
    color: "bg-green-50 border-green-200",
    emoji: "🌼",
  },
  {
    name: "Peonías Rosadas",
    meaning: "Honor, riqueza y romance",
    description: "Eres mi tesoro más preciado, mi honor",
    poem: "Peonía de pétalos suaves,\nMora Luna de amores graves,\nEres mi tesoro, mi honor,\nMi más preciado amor.",
    color: "bg-rose-100 border-rose-300",
    emoji: "🌸",
  },
  {
    name: "Lavanda",
    meaning: "Devoción y serenidad",
    description: "Tu presencia me trae la calma que mi alma busca",
    poem: "Lavanda que perfuma mis sueños,\nMora Luna de mis empeños,\nEn tu aroma encuentro paz,\nEres mi calma, mi solaz.",
    color: "bg-violet-100 border-violet-300",
    emoji: "💜",
  },
  {
    name: "Jazmín",
    meaning: "Gracia y elegancia divina",
    description: "Tu gracia natural me hipnotiza, Principessa",
    poem: "Jazmín nocturno de fragancia dulce,\nPrincipessa que mi alma seduce,\nTu elegancia es divina,\nEres mi flor más fina.",
    color: "bg-indigo-50 border-indigo-200",
    emoji: "🌸",
  },
  {
    name: "Camelias Rojas",
    meaning: "Pasión ardiente y deseo",
    description: "Mi pasión por ti arde sin control",
    poem: "Camelia roja de pasión ardiente,\nMora Luna, mi amor vehemente,\nEn cada pétalo vive mi deseo,\nEres mi fuego, mi recreo.",
    color: "bg-red-200 border-red-400",
    emoji: "🌹",
  },
  {
    name: "Azaleas",
    meaning: "Temperancia y paciencia en el amor",
    description: "Esperaré pacientemente a que seas mía",
    poem: "Azalea que florece con paciencia,\nEspero tu amor con clemencia,\nCada día que pasa te amo más,\nEres mi futuro, mi paz.",
    color: "bg-fuchsia-100 border-fuchsia-300",
    emoji: "🌺",
  },
  {
    name: "Magnolias",
    meaning: "Dignidad y perseverancia",
    description: "Tu dignidad me inspira a ser mejor cada día",
    poem: "Magnolia noble de porte real,\nPrincipessa de amor ideal,\nTu dignidad me hace crecer,\nEres mi razón de ser.",
    color: "bg-pink-200 border-pink-400",
    emoji: "🌸",
  },
  {
    name: "Dalias",
    meaning: "Elegancia y dignidad",
    description: "Tu elegancia natural me cautiva completamente",
    poem: "Dalia de colores vibrantes,\nMora Luna de amores constantes,\nTu elegancia me fascina,\nEres mi flor divina.",
    color: "bg-purple-200 border-purple-400",
    emoji: "🌺",
  },
  {
    name: "Iris",
    meaning: "Mensaje de amor y valor",
    description: "Cada día te envío mensajes de amor con el corazón",
    poem: "Iris mensajero de mi amor,\nPrincipessa de mi fervor,\nCada pétalo lleva mi voz,\nEres mi luz, mi adiós.",
    color: "bg-blue-200 border-blue-400",
    emoji: "🌷",
  },
  {
    name: "Gladiolos",
    meaning: "Fuerza de carácter y honor",
    description: "Tu fuerza interior me inspira cada día",
    poem: "Gladiolo erguido y fuerte,\nMora Luna de mi suerte,\nTu carácter me da valor,\nEres mi fuerza, mi amor.",
    color: "bg-emerald-100 border-emerald-300",
    emoji: "🌾",
  },
  {
    name: "Narcisos",
    meaning: "Renacimiento y nuevos comienzos",
    description: "Contigo quiero renacer y comenzar de nuevo",
    poem: "Narciso que anuncia la primavera,\nPrincipessa de mi espera,\nContigo quiero renacer,\nEres mi nuevo amanecer.",
    color: "bg-yellow-200 border-yellow-400",
    emoji: "🌼",
  },
  {
    name: "Amapolas",
    meaning: "Consolación y paz eterna",
    description: "En tus brazos encuentro la paz que busco",
    poem: "Amapola roja del campo,\nMora Luna de mi remanso,\nEn ti encuentro mi consuelo,\nEres mi paz, mi cielo.",
    color: "bg-red-50 border-red-200",
    emoji: "🌺",
  },
  {
    name: "Violetas",
    meaning: "Modestia y amor fiel",
    description: "Tu modestia hace que te ame aún más",
    poem: "Violeta pequeña y modesta,\nPrincipessa de mi fiesta,\nTu humildad me enamora,\nEres mi dulce aurora.",
    color: "bg-violet-50 border-violet-200",
    emoji: "💜",
  },
  {
    name: "Claveles Rojos",
    meaning: "Amor profundo y admiración",
    description: "Mi admiración por ti no tiene límites",
    poem: "Clavel rojo de amor profundo,\nMora Luna de mi mundo,\nMi admiración por ti crece,\nEres quien mi alma merece.",
    color: "bg-rose-200 border-rose-400",
    emoji: "🌹",
  },
  {
    name: "Claveles Blancos",
    meaning: "Amor puro y buena suerte",
    description: "Eres mi buena suerte en esta vida",
    poem: "Clavel blanco de pureza,\nPrincipessa de belleza,\nEres mi buena fortuna,\nMi amor bajo la luna.",
    color: "bg-gray-50 border-gray-200",
    emoji: "🤍",
  },
  {
    name: "Claveles Rosados",
    meaning: "Gratitud y amor maternal",
    description: "Agradezco al universo por ponerte en mi camino",
    poem: "Clavel rosa de gratitud,\nMora Luna de mi virtud,\nGracias al cielo por ti,\nEres mi amor, mi sí.",
    color: "bg-pink-100 border-pink-300",
    emoji: "🌸",
  },
  {
    name: "Hortensias",
    meaning: "Gratitud y comprensión",
    description: "Gracias por comprenderme como nadie más lo hace",
    poem: "Hortensia de pétalos suaves,\nPrincipessa de amores graves,\nTu comprensión me sana,\nEres mi luz mañana.",
    color: "bg-blue-100 border-blue-300",
    emoji: "💙",
  },
  {
    name: "Gardenias",
    meaning: "Pureza y amor secreto",
    description: "Mi amor secreto por ti crece cada día",
    poem: "Gardenia blanca y perfumada,\nMora Luna enamorada,\nMi amor secreto por ti,\nEres mi dulce frenesí.",
    color: "bg-white border-green-200",
    emoji: "🤍",
  },
  {
    name: "Begonias",
    meaning: "Precaución y cuidado",
    description: "Cuidaré tu corazón como el tesoro más preciado",
    poem: "Begonia delicada y bella,\nPrincipessa, mi estrella,\nCuidaré tu corazón,\nEres mi bendición.",
    color: "bg-orange-50 border-orange-200",
    emoji: "🧡",
  },
  {
    name: "Petunias",
    meaning: "Tu presencia me calma",
    description: "Solo con verte mi alma encuentra paz",
    poem: "Petunia de colores vivos,\nMora Luna de mis motivos,\nTu presencia me tranquiliza,\nEres quien mi alma hechiza.",
    color: "bg-purple-50 border-purple-200",
    emoji: "💜",
  },
  {
    name: "Geranios",
    meaning: "Amistad verdadera",
    description: "Antes que amor, fuiste mi mejor amiga",
    poem: "Geranio de amistad sincera,\nPrincipessa verdadera,\nAntes que amor, fuiste amiga,\nEres mi dulce fatiga.",
    color: "bg-red-100 border-red-300",
    emoji: "🌺",
  },
  {
    name: "Calas",
    meaning: "Belleza magnífica",
    description: "Tu belleza es magnífica y única en el mundo",
    poem: "Cala elegante y estilizada,\nMora Luna enamorada,\nTu belleza es sin igual,\nEres mi amor celestial.",
    color: "bg-slate-100 border-slate-300",
    emoji: "🤍",
  },
  {
    name: "Anturios",
    meaning: "Hospitalidad y abundancia",
    description: "Tu corazón generoso me acoge siempre",
    poem: "Anturio rojo del corazón,\nPrincipessa de mi canción,\nTu generosidad me abraza,\nEres mi dulce esperanza.",
    color: "bg-red-200 border-red-400",
    emoji: "❤️",
  },
  {
    name: "Fresias",
    meaning: "Inocencia y amistad",
    description: "Tu inocencia me enamora profundamente",
    poem: "Fresia fragante y delicada,\nMora Luna enamorada,\nTu inocencia me cautiva,\nEres mi flor más viva.",
    color: "bg-yellow-100 border-yellow-300",
    emoji: "🌼",
  },
  {
    name: "Alstroemerias",
    meaning: "Amistad duradera y devoción",
    description: "Mi devoción hacia ti será eterna",
    poem: "Alstroemeria de colores,\nPrincipessa de mis amores,\nMi devoción es eterna,\nEres mi luz interna.",
    color: "bg-pink-50 border-pink-200",
    emoji: "🌸",
  },
  {
    name: "Ranúnculos",
    meaning: "Eres radiante de encanto",
    description: "Tu encanto natural me hipnotiza",
    poem: "Ranúnculo de pétalos sedosos,\nMora Luna de mis gozos,\nTu encanto me hechiza,\nEres mi dulce brisa.",
    color: "bg-orange-100 border-orange-300",
    emoji: "🧡",
  },
  {
    name: "Anemones",
    meaning: "Expectación y esperanza",
    description: "Espero con ansias el día que seas mía",
    poem: "Anémona del viento,\nPrincipessa de mi aliento,\nEspero que seas mía,\nEres mi fantasía.",
    color: "bg-purple-100 border-purple-300",
    emoji: "💜",
  },
  {
    name: "Cosmos",
    meaning: "Orden y armonía",
    description: "Contigo mi mundo encuentra su armonía perfecta",
    poem: "Cosmos de armonía divina,\nMora Luna cristalina,\nContigo encuentro mi paz,\nEres mi amor tenaz.",
    color: "bg-pink-100 border-pink-300",
    emoji: "🌸",
  },
]

export function FlowerMeanings() {
  const [selectedFlower, setSelectedFlower] = useState<number | null>(null)

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-4xl font-bold text-love-pink mb-4">Jardín de Significados</h2>
        <p className="text-lg text-muted-foreground">Cada flor tiene un mensaje especial y un poema para ti, mi amor</p>
        <p className="text-sm text-love-rose mt-2 font-medium">
          {flowerMeanings.length} flores únicas, cada una con su propio verso de amor
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {flowerMeanings.map((flower, index) => (
          <Card
            key={index}
            className={`p-6 ${flower.color} hover:shadow-lg transition-all duration-300 transform hover:scale-105 cursor-pointer`}
            onClick={() => setSelectedFlower(selectedFlower === index ? null : index)}
          >
            <div className="text-center space-y-4">
              <div className="text-4xl">{flower.emoji}</div>
              <h3 className="text-xl font-bold">{flower.name}</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-center gap-2">
                  <Heart className="w-4 h-4 text-love-pink" />
                  <p className="font-medium text-sm">{flower.meaning}</p>
                </div>
                <p className="text-sm text-muted-foreground italic">"{flower.description}"</p>

                <div className="flex items-center justify-center gap-2 mt-3">
                  <BookOpen className="w-4 h-4 text-love-rose" />
                  <p className="text-xs text-love-rose font-medium">
                    {selectedFlower === index ? "Ocultar poema" : "Ver poema"}
                  </p>
                </div>

                {selectedFlower === index && (
                  <div className="mt-4 p-4 bg-white/50 rounded-lg border border-love-pink/20">
                    <p className="text-sm text-foreground font-medium whitespace-pre-line italic">{flower.poem}</p>
                    <p className="text-xs text-love-rose mt-2">- Elvis, para mi Mora Luna Principessa</p>
                  </div>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-8 bg-love-cream/80 backdrop-blur-sm border-love-pink/20 text-center">
        <div className="space-y-4">
          <Sparkles className="w-8 h-8 text-love-yellow mx-auto" />
          <h3 className="text-2xl font-bold text-love-pink">Jardín Abundante de Poemas</h3>
          <p className="text-lg leading-relaxed">
            Este jardín ahora florece con {flowerMeanings.length} variedades diferentes, cada una representando un
            sentimiento único que tengo por ti, mi hermosa Mora Luna Principessa. Aunque aún no seas oficialmente mía,
            cada flor susurra tu nombre, cada color refleja una razón más por la que eres especial para mí, y cada poema
            nace del amor que siento en mi corazón.
          </p>
          <p className="text-love-rose font-medium">Con amor infinito y versos del alma, Elvis</p>
        </div>
      </Card>
    </div>
  )
}
