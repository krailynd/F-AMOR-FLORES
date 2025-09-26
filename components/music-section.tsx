"use client"

import { Card } from "@/components/ui/card"
import { Music, Heart, Play, Pause } from "lucide-react"
import { useState } from "react"

const romanticSongs = [
  {
    title: "Perfect",
    artist: "Ed Sheeran",
    reason: "Porque eres perfecta tal como eres, mi Mora Luna",
    mood: "Romántico y dulce",
    color: "bg-pink-100 border-pink-300",
    emoji: "💕",
  },
  {
    title: "All of Me",
    artist: "John Legend",
    reason: "Te daría todo de mí, Principessa hermosa",
    mood: "Apasionado y profundo",
    color: "bg-red-100 border-red-300",
    emoji: "❤️",
  },
  {
    title: "Thinking Out Loud",
    artist: "Ed Sheeran",
    reason: "Pensando en voz alta sobre nuestro futuro juntos",
    mood: "Soñador y esperanzador",
    color: "bg-blue-100 border-blue-300",
    emoji: "💭",
  },
  {
    title: "A Thousand Years",
    artist: "Christina Perri",
    reason: "Te esperaría mil años, mi Luna brillante",
    mood: "Eterno y paciente",
    color: "bg-purple-100 border-purple-300",
    emoji: "⏳",
  },
  {
    title: "Can't Help Myself",
    artist: "Four Tops",
    reason: "No puedo evitar enamorarme más de ti cada día",
    mood: "Alegre y contagioso",
    color: "bg-yellow-100 border-yellow-300",
    emoji: "😍",
  },
  {
    title: "La Vida Es Una Flor",
    artist: "Ace of Base",
    reason: "La vida contigo sería como una flor eterna",
    mood: "Optimista y colorido",
    color: "bg-green-100 border-green-300",
    emoji: "🌸",
  },
  {
    title: "Eres Tú",
    artist: "Mocedades",
    reason: "Eres tú mi canción, mi verso, mi melodía",
    mood: "Clásico y nostálgico",
    color: "bg-orange-100 border-orange-300",
    emoji: "🎵",
  },
  {
    title: "Stand By Me",
    artist: "Ben E. King",
    reason: "Quédate a mi lado, mi casi todo",
    mood: "Protector y leal",
    color: "bg-indigo-100 border-indigo-300",
    emoji: "🤝",
  },
  {
    title: "Moon River",
    artist: "Audrey Hepburn",
    reason: "Como el río de la luna, fluyes en mis sueños",
    mood: "Elegante y soñador",
    color: "bg-slate-100 border-slate-300",
    emoji: "🌙",
  },
  {
    title: "Fly Me to the Moon",
    artist: "Frank Sinatra",
    reason: "Llévame a la luna, mi Luna hermosa",
    mood: "Clásico y romántico",
    color: "bg-cyan-100 border-cyan-300",
    emoji: "🚀",
  },
]

const danceStyles = [
  {
    name: "Vals Lento",
    description: "Abrazados suavemente, girando bajo las estrellas",
    songs: ["Perfect", "A Thousand Years"],
    emoji: "💃",
  },
  {
    name: "Bachata Romántica",
    description: "Pegaditos, sintiendo el ritmo del corazón",
    songs: ["All of Me", "Stand By Me"],
    emoji: "💑",
  },
  {
    name: "Swing Alegre",
    description: "Riendo y girando con energía y diversión",
    songs: ["Can't Help Myself", "Fly Me to the Moon"],
    emoji: "🕺",
  },
  {
    name: "Baile Libre",
    description: "Sin reglas, solo siguiendo lo que sentimos",
    songs: ["La Vida Es Una Flor", "Eres Tú"],
    emoji: "🎭",
  },
]

export function MusicSection() {
  const [selectedSong, setSelectedSong] = useState<number | null>(null)
  const [playingDance, setPlayingDance] = useState<number | null>(null)

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-4xl font-bold text-love-pink mb-4">Nuestra Playlist de Baile</h2>
        <p className="text-lg text-muted-foreground">Canciones para bailar juntos, mi Mora Luna Principessa</p>
      </div>

      {/* Sección de canciones */}
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-love-rose text-center">🎵 Canciones Especiales 🎵</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {romanticSongs.map((song, index) => (
            <Card
              key={index}
              className={`p-4 ${song.color} hover:shadow-lg transition-all duration-300 transform hover:scale-105 cursor-pointer`}
              onClick={() => setSelectedSong(selectedSong === index ? null : index)}
            >
              <div className="flex items-center gap-3">
                <div className="text-2xl">{song.emoji}</div>
                <div className="flex-1">
                  <h4 className="font-bold text-sm">{song.title}</h4>
                  <p className="text-xs text-muted-foreground">{song.artist}</p>
                  <p className="text-xs text-love-rose font-medium">{song.mood}</p>
                </div>
                <Music className="w-4 h-4 text-love-pink" />
              </div>

              {selectedSong === index && (
                <div className="mt-3 pt-3 border-t border-love-pink/20">
                  <p className="text-xs italic text-foreground">"{song.reason}"</p>
                  <p className="text-xs text-love-rose mt-1">- Elvis 💕</p>
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>

      {/* Sección de estilos de baile */}
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-love-rose text-center">💃 Estilos de Baile 🕺</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {danceStyles.map((dance, index) => (
            <Card
              key={index}
              className="p-6 bg-love-cream/80 backdrop-blur-sm border-love-pink/20 hover:shadow-lg transition-all duration-300"
            >
              <div className="text-center space-y-4">
                <div className="text-4xl">{dance.emoji}</div>
                <h4 className="text-xl font-bold text-love-pink">{dance.name}</h4>
                <p className="text-sm text-muted-foreground italic">"{dance.description}"</p>

                <div className="space-y-2">
                  <p className="text-xs font-medium text-love-rose">Canciones perfectas:</p>
                  <div className="flex flex-wrap gap-1 justify-center">
                    {dance.songs.map((songName, songIndex) => (
                      <span key={songIndex} className="text-xs bg-love-pink/20 text-love-pink px-2 py-1 rounded-full">
                        {songName}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className="flex items-center justify-center gap-2 cursor-pointer hover:text-love-pink transition-colors"
                  onClick={() => setPlayingDance(playingDance === index ? null : index)}
                >
                  {playingDance === index ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span className="text-xs font-medium">
                    {playingDance === index ? "Pausar imaginación" : "Imaginar bailando"}
                  </span>
                </div>

                {playingDance === index && (
                  <div className="mt-3 p-3 bg-white/50 rounded-lg">
                    <p className="text-xs text-foreground italic">
                      "Imagino este momento contigo, mi{" "}
                      {dance.name === "Vals Lento"
                        ? "Luna"
                        : dance.name === "Bachata Romántica"
                          ? "Mora"
                          : "Principessa"}
                      ...
                      {dance.name === "Vals Lento" && " girando lentamente bajo la luz de la luna que eres tú"}
                      {dance.name === "Bachata Romántica" && " sintiendo tu corazón latir junto al mío"}
                      {dance.name === "Swing Alegre" && " riendo juntos mientras el mundo desaparece"}
                      {dance.name === "Baile Libre" && " libres como el viento, unidos por la música"}"
                    </p>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Mensaje especial */}
      <Card className="p-8 bg-love-cream/80 backdrop-blur-sm border-love-pink/20 text-center">
        <div className="space-y-4">
          <div className="flex justify-center gap-2">
            <Music className="w-8 h-8 text-love-yellow" />
            <Heart className="w-8 h-8 text-love-pink heart-beat" />
            <Music className="w-8 h-8 text-love-yellow" />
          </div>
          <h3 className="text-2xl font-bold text-love-pink">Nuestra Pista de Baile Imaginaria</h3>
          <p className="text-lg leading-relaxed">
            Mi querida Mora Luna Principessa, aunque aún no hayamos bailado juntos, ya imagino cada paso, cada giro,
            cada sonrisa que compartiremos. Esta playlist está hecha para esos momentos soñados, para cuando finalmente
            pueda tomarte de la mano y bailar contigo bajo las estrellas.
          </p>
          <p className="text-love-rose font-medium">Esperando nuestro primer baile, Elvis 💕🎵</p>
        </div>
      </Card>
    </div>
  )
}
