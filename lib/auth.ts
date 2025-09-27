// Sistema de autenticación personalizado con contraseña unificada
const PRIVATE_PASSWORD = "solmoralunafrancescayelvis"

export function validatePrivatePassword(password: string): boolean {
  return password === PRIVATE_PASSWORD
}

export function setPrivateAuth(section: "gallery" | "chat" | "notes") {
  if (typeof window !== "undefined") {
    localStorage.setItem(`${section}_authenticated`, "true")
    localStorage.setItem(`${section}_auth_time`, Date.now().toString())
  }
}

export function isPrivateAuthenticated(section: "gallery" | "chat" | "notes"): boolean {
  if (typeof window === "undefined") return false

  const isAuth = localStorage.getItem(`${section}_authenticated`) === "true"
  const authTime = localStorage.getItem(`${section}_auth_time`)

  if (!isAuth || !authTime) return false

  // La sesión expira después de 24 horas
  const twentyFourHours = 24 * 60 * 60 * 1000
  const isExpired = Date.now() - Number.parseInt(authTime) > twentyFourHours

  if (isExpired) {
    clearPrivateAuth(section)
    return false
  }

  return true
}

export function clearPrivateAuth(section: "gallery" | "chat" | "notes") {
  if (typeof window !== "undefined") {
    localStorage.removeItem(`${section}_authenticated`)
    localStorage.removeItem(`${section}_auth_time`)
  }
}

export function setNavigationVisible(visible: boolean) {
  if (typeof window !== "undefined") {
    localStorage.setItem("navigation_visible", visible.toString())
  }
}

export function isNavigationVisible(): boolean {
  if (typeof window === "undefined") return true
  return localStorage.getItem("navigation_visible") !== "false"
}

// Funciones legacy para compatibilidad
export function validateGalleryPassword(password: string): boolean {
  return validatePrivatePassword(password)
}

export function setGalleryAuth() {
  setPrivateAuth("gallery")
}

export function isGalleryAuthenticated(): boolean {
  return isPrivateAuthenticated("gallery")
}

export function clearGalleryAuth() {
  clearPrivateAuth("gallery")
}

// Funciones para identificar usuarios
export function getCurrentUser(): string {
  if (typeof window === "undefined") return "elvis"
  return localStorage.getItem("current_user") || "elvis"
}

export function setCurrentUser(user: "elvis" | "francesca") {
  if (typeof window !== "undefined") {
    localStorage.setItem("current_user", user)
  }
}
